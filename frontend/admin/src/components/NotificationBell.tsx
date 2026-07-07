'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import {
  Bell, ArrowDownToLine, ArrowUpFromLine, ShieldCheck, LifeBuoy,
  Users, TrendingUp, UserPlus, CheckCheck, Loader2,
} from 'lucide-react';
import {
  useAdminNotifications,
  type AdminNotification,
  type AdminNotificationType,
} from '@/hooks/useAdminNotifications';

const ICONS: Record<AdminNotificationType, typeof Bell> = {
  deposit: ArrowDownToLine,
  withdrawal: ArrowUpFromLine,
  kyc: ShieldCheck,
  ticket: LifeBuoy,
  ib: Users,
  master: TrendingUp,
  registration: UserPlus,
};

const SEVERITY_CLASS: Record<string, string> = {
  info: 'bg-info/15 text-info',
  warning: 'bg-warning/15 text-warning',
  success: 'bg-buy/15 text-buy',
  danger: 'bg-sell/15 text-sell',
};

const CATEGORY_LABEL: Record<AdminNotificationType, string> = {
  deposit: 'Deposits',
  withdrawal: 'Withdrawals',
  kyc: 'KYC',
  ticket: 'Tickets',
  ib: 'IB',
  master: 'Masters',
  registration: 'New users',
};

function relTime(iso: string): string {
  try {
    return formatDistanceToNow(new Date(iso), { addSuffix: true });
  } catch {
    return '';
  }
}

export default function NotificationBell() {
  const router = useRouter();
  const { feed, loading, unread, markAllRead, isUnread } = useAdminNotifications();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next && unread > 0) markAllRead();
  };

  const openItem = (n: AdminNotification) => {
    setOpen(false);
    if (n.action_url) router.push(n.action_url);
  };

  const categoryChips = (Object.entries(feed.counts) as [AdminNotificationType, number][])
    .filter(([, c]) => c > 0);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={toggle}
        aria-label="Notifications"
        className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-bg-primary/40 border border-border-primary/30 text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-fast"
      >
        <Bell size={16} />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-sell text-white text-[9px] font-bold leading-none tabular-nums">
            {unread > 99 ? '99+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-[340px] max-w-[92vw] rounded-xl border border-border-primary/50 bg-bg-secondary shadow-dropdown z-[80] overflow-hidden animate-slide-down">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border-primary/40">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-text-primary">Notifications</span>
              {feed.total > 0 && (
                <span className="text-xxs font-medium text-text-tertiary bg-bg-tertiary px-1.5 py-0.5 rounded">
                  {feed.total} pending
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={markAllRead}
              className="flex items-center gap-1 text-xxs text-text-tertiary hover:text-buy transition-fast"
              title="Mark all read"
            >
              <CheckCheck size={13} /> Mark read
            </button>
          </div>

          {/* Category chips */}
          {categoryChips.length > 0 && (
            <div className="flex flex-wrap gap-1.5 px-4 py-2.5 border-b border-border-primary/30">
              {categoryChips.map(([type, count]) => (
                <span
                  key={type}
                  className="text-xxs font-medium text-text-secondary bg-bg-primary/50 border border-border-primary/30 rounded-full px-2 py-0.5"
                >
                  {CATEGORY_LABEL[type]}: <span className="text-text-primary font-semibold">{count}</span>
                </span>
              ))}
            </div>
          )}

          {/* List */}
          <div className="max-h-[60vh] overflow-y-auto">
            {loading && feed.items.length === 0 ? (
              <div className="flex items-center justify-center py-10 text-text-tertiary">
                <Loader2 size={18} className="animate-spin" />
              </div>
            ) : feed.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                <div className="w-10 h-10 rounded-full bg-bg-tertiary flex items-center justify-center mb-2">
                  <Bell size={18} className="text-text-tertiary" />
                </div>
                <p className="text-xs text-text-secondary font-medium">You&apos;re all caught up</p>
                <p className="text-xxs text-text-tertiary mt-0.5">No pending items right now</p>
              </div>
            ) : (
              feed.items.map((n) => {
                const Icon = ICONS[n.type] ?? Bell;
                const fresh = isUnread(n);
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => openItem(n)}
                    className={`w-full flex items-start gap-3 px-4 py-3 text-left border-b border-border-primary/20 hover:bg-bg-hover transition-fast ${
                      fresh ? 'bg-buy/[0.04]' : ''
                    }`}
                  >
                    <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${SEVERITY_CLASS[n.severity] || SEVERITY_CLASS.info}`}>
                      <Icon size={15} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-text-primary truncate">{n.title}</span>
                        {fresh && <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-buy" />}
                      </div>
                      <p className="text-xxs text-text-secondary mt-0.5 line-clamp-2">{n.message}</p>
                      <p className="text-xxs text-text-tertiary mt-1">{relTime(n.created_at)}</p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
