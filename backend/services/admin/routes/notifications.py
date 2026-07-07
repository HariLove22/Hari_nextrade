"""Admin Notifications — derived feed of admin-actionable events.

Read-only and permission-aware: each admin/employee only sees categories
they can access. Read/unread state is tracked client-side via a
"last seen" timestamp, so these endpoints are stateless.
"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from packages.common.src.database import get_db
from packages.common.src.models import User
from dependencies import get_current_admin, resolve_admin_permissions
from services import notification_service

router = APIRouter(prefix="/notifications", tags=["Notifications"])


@router.get("")
@router.get("/")
async def list_notifications(
    limit: int = Query(30, ge=1, le=100),
    admin: User = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db),
):
    """Full feed: merged, time-sorted actionable items + per-category counts."""
    perms = await resolve_admin_permissions(admin, db)
    return await notification_service.build_feed(db=db, perms=perms, limit=limit)


@router.get("/summary")
async def notifications_summary(
    admin: User = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db),
):
    """Lightweight counts only — for polling the bell badge cheaply."""
    perms = await resolve_admin_permissions(admin, db)
    return await notification_service.build_summary(db=db, perms=perms)
