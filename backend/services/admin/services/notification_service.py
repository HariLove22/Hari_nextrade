"""Admin Notification Service.

Builds a real-time feed of admin-actionable events by aggregating the
platform's pending / recent items (deposits, withdrawals, KYC, support
tickets, IB applications, master-account requests, new registrations).

This is a *derived* feed — it reflects live DB state, needs no extra table,
and is always accurate. Read/unread state is tracked client-side via a
"last seen" timestamp, so the endpoint is stateless.

Every category is gated by the requesting admin's permission set, so an
employee only ever sees notifications for areas they can access.
"""
from datetime import datetime, timedelta, timezone

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from packages.common.src.models import (
    User, Deposit, Withdrawal, KYCDocument, SupportTicket,
    IBApplication, MasterAccount,
)

# category key -> (permission required to see it)
CATEGORY_PERMISSION = {
    "deposit": "deposits.view",
    "withdrawal": "withdrawals.view",
    "kyc": "kyc.view",
    "ticket": "tickets.view",
    "ib": "ib.view",
    "master": "social.view",
    "registration": "users.view",
}

_PER_CATEGORY_FETCH = 8  # recent rows to surface per category in the feed


def _has(perms: set, category: str) -> bool:
    if "*" in perms:
        return True
    return CATEGORY_PERMISSION.get(category) in perms


def _iso(dt) -> str | None:
    if dt is None:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.isoformat()


def _display_name(user: User | None) -> str:
    if user is None:
        return "Unknown user"
    name = " ".join(p for p in [user.first_name, user.last_name] if p).strip()
    return name or user.email or "Unknown user"


async def _count(db: AsyncSession, stmt) -> int:
    return (await db.execute(stmt)).scalar() or 0


async def build_summary(db: AsyncSession, perms: set) -> dict:
    """Lightweight counts for the bell badge (no row payloads)."""
    counts: dict[str, int] = {}

    if _has(perms, "deposit"):
        counts["deposit"] = await _count(
            db, select(func.count(Deposit.id)).where(Deposit.status == "pending")
        )
    if _has(perms, "withdrawal"):
        counts["withdrawal"] = await _count(
            db, select(func.count(Withdrawal.id)).where(Withdrawal.status == "pending")
        )
    if _has(perms, "kyc"):
        counts["kyc"] = await _count(
            db, select(func.count(func.distinct(KYCDocument.user_id))).where(
                KYCDocument.status == "pending"
            )
        )
    if _has(perms, "ticket"):
        counts["ticket"] = await _count(
            db, select(func.count(SupportTicket.id)).where(
                SupportTicket.status.in_(["open", "in_progress"])
            )
        )
    if _has(perms, "ib"):
        counts["ib"] = await _count(
            db, select(func.count(IBApplication.id)).where(IBApplication.status == "pending")
        )
    if _has(perms, "master"):
        counts["master"] = await _count(
            db, select(func.count(MasterAccount.id)).where(MasterAccount.status == "pending")
        )
    if _has(perms, "registration"):
        day_ago = datetime.utcnow() - timedelta(hours=24)
        counts["registration"] = await _count(
            db, select(func.count(User.id)).where(
                User.role.notin_(["admin", "super_admin"]),
                User.is_demo == False,
                User.created_at >= day_ago,
            )
        )

    return {"counts": counts, "total": sum(counts.values())}


async def build_feed(db: AsyncSession, perms: set, limit: int = 30) -> dict:
    """Full notification feed: per-category counts + a merged, time-sorted item list."""
    items: list[dict] = []
    counts: dict[str, int] = {}

    # ── Pending deposits ──────────────────────────────────────────────
    if _has(perms, "deposit"):
        counts["deposit"] = await _count(
            db, select(func.count(Deposit.id)).where(Deposit.status == "pending")
        )
        rows = (await db.execute(
            select(Deposit).where(Deposit.status == "pending")
            .order_by(Deposit.created_at.desc()).limit(_PER_CATEGORY_FETCH)
        )).scalars().all()
        for d in rows:
            items.append({
                "id": f"deposit:{d.id}",
                "type": "deposit",
                "severity": "warning",
                "title": "New deposit request",
                "message": f"${float(d.amount):,.2f} via {d.method or 'manual'} — {_display_name(d.user)}",
                "action_url": "/deposits",
                "entity_id": str(d.id),
                "created_at": _iso(d.created_at),
            })

    # ── Pending withdrawals ───────────────────────────────────────────
    if _has(perms, "withdrawal"):
        counts["withdrawal"] = await _count(
            db, select(func.count(Withdrawal.id)).where(Withdrawal.status == "pending")
        )
        rows = (await db.execute(
            select(Withdrawal).where(Withdrawal.status == "pending")
            .order_by(Withdrawal.created_at.desc()).limit(_PER_CATEGORY_FETCH)
        )).scalars().all()
        for w in rows:
            items.append({
                "id": f"withdrawal:{w.id}",
                "type": "withdrawal",
                "severity": "danger",
                "title": "Withdrawal request",
                "message": f"${float(w.amount):,.2f} via {w.method or 'manual'} — {_display_name(w.user)}",
                "action_url": "/deposits",
                "entity_id": str(w.id),
                "created_at": _iso(w.created_at),
            })

    # ── Pending KYC (one item per user with pending docs) ─────────────
    if _has(perms, "kyc"):
        counts["kyc"] = await _count(
            db, select(func.count(func.distinct(KYCDocument.user_id))).where(
                KYCDocument.status == "pending"
            )
        )
        rows = (await db.execute(
            select(
                KYCDocument.user_id,
                func.max(KYCDocument.created_at).label("latest"),
                func.count(KYCDocument.id).label("docs"),
            )
            .where(KYCDocument.status == "pending")
            .group_by(KYCDocument.user_id)
            .order_by(func.max(KYCDocument.created_at).desc())
            .limit(_PER_CATEGORY_FETCH)
        )).all()
        user_ids = [r.user_id for r in rows]
        umap = {}
        if user_ids:
            users = (await db.execute(select(User).where(User.id.in_(user_ids)))).scalars().all()
            umap = {u.id: u for u in users}
        for r in rows:
            items.append({
                "id": f"kyc:{r.user_id}",
                "type": "kyc",
                "severity": "info",
                "title": "KYC awaiting review",
                "message": f"{r.docs} document(s) from {_display_name(umap.get(r.user_id))}",
                "action_url": "/kyc",
                "entity_id": str(r.user_id),
                "created_at": _iso(r.latest),
            })

    # ── Open support tickets ──────────────────────────────────────────
    if _has(perms, "ticket"):
        counts["ticket"] = await _count(
            db, select(func.count(SupportTicket.id)).where(
                SupportTicket.status.in_(["open", "in_progress"])
            )
        )
        rows = (await db.execute(
            select(SupportTicket).where(SupportTicket.status.in_(["open", "in_progress"]))
            .order_by(SupportTicket.created_at.desc()).limit(_PER_CATEGORY_FETCH)
        )).scalars().all()
        for t in rows:
            items.append({
                "id": f"ticket:{t.id}",
                "type": "ticket",
                "severity": "info",
                "title": "Support ticket",
                "message": f"{t.subject} — {_display_name(t.user)}",
                "action_url": "/support",
                "entity_id": str(t.id),
                "created_at": _iso(t.created_at),
            })

    # ── Pending IB applications ───────────────────────────────────────
    if _has(perms, "ib"):
        counts["ib"] = await _count(
            db, select(func.count(IBApplication.id)).where(IBApplication.status == "pending")
        )
        rows = (await db.execute(
            select(IBApplication).where(IBApplication.status == "pending")
            .order_by(IBApplication.created_at.desc()).limit(_PER_CATEGORY_FETCH)
        )).scalars().all()
        for a in rows:
            items.append({
                "id": f"ib:{a.id}",
                "type": "ib",
                "severity": "info",
                "title": "IB / partner application",
                "message": f"Application from {_display_name(a.user)}",
                "action_url": "/business/ib",
                "entity_id": str(a.id),
                "created_at": _iso(a.created_at),
            })

    # ── Pending master-account requests ───────────────────────────────
    if _has(perms, "master"):
        counts["master"] = await _count(
            db, select(func.count(MasterAccount.id)).where(MasterAccount.status == "pending")
        )
        # Select explicit columns (not the full ORM entity) so newer model
        # columns that may be missing on older DBs don't break the query.
        rows = (await db.execute(
            select(MasterAccount.id, MasterAccount.master_type, MasterAccount.created_at)
            .where(MasterAccount.status == "pending")
            .order_by(MasterAccount.created_at.desc()).limit(_PER_CATEGORY_FETCH)
        )).all()
        for m in rows:
            items.append({
                "id": f"master:{m.id}",
                "type": "master",
                "severity": "info",
                "title": "Master account request",
                "message": f"{(m.master_type or 'master').upper()} request pending approval",
                "action_url": "/social",
                "entity_id": str(m.id),
                "created_at": _iso(m.created_at),
            })

    # ── New registrations (last 24h) ──────────────────────────────────
    if _has(perms, "registration"):
        day_ago = datetime.utcnow() - timedelta(hours=24)
        counts["registration"] = await _count(
            db, select(func.count(User.id)).where(
                User.role.notin_(["admin", "super_admin"]),
                User.is_demo == False,
                User.created_at >= day_ago,
            )
        )
        rows = (await db.execute(
            select(User).where(
                User.role.notin_(["admin", "super_admin"]),
                User.is_demo == False,
                User.created_at >= day_ago,
            ).order_by(User.created_at.desc()).limit(_PER_CATEGORY_FETCH)
        )).scalars().all()
        for u in rows:
            items.append({
                "id": f"registration:{u.id}",
                "type": "registration",
                "severity": "success",
                "title": "New user registered",
                "message": f"{_display_name(u)} ({u.email})",
                "action_url": f"/users/{u.id}",
                "entity_id": str(u.id),
                "created_at": _iso(u.created_at),
            })

    # Merge + sort newest-first, cap to limit.
    items.sort(key=lambda i: i["created_at"] or "", reverse=True)
    items = items[:limit]

    return {
        "items": items,
        "counts": counts,
        "total": sum(counts.values()),
    }
