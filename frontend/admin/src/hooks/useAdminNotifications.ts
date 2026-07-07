'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { adminApi } from '@/lib/api';

export type AdminNotificationType =
  | 'deposit' | 'withdrawal' | 'kyc' | 'ticket' | 'ib' | 'master' | 'registration';

export type AdminNotificationSeverity = 'info' | 'warning' | 'success' | 'danger';

export interface AdminNotification {
  id: string;
  type: AdminNotificationType;
  severity: AdminNotificationSeverity;
  title: string;
  message: string;
  action_url: string;
  entity_id: string;
  created_at: string;
}

export interface NotificationFeed {
  items: AdminNotification[];
  counts: Partial<Record<AdminNotificationType, number>>;
  total: number;
}

const SEEN_KEY = 'admin_notif_seen_at';
const POLL_MS = 30_000;

function readSeen(): number {
  if (typeof window === 'undefined') return 0;
  const raw = window.localStorage.getItem(SEEN_KEY);
  const t = raw ? Date.parse(raw) : NaN;
  return Number.isNaN(t) ? 0 : t;
}

/**
 * Polls the admin notifications feed and tracks read/unread client-side via a
 * "last seen" timestamp. `unread` = items newer than the last time the admin
 * opened the bell. Stateless on the server.
 */
export function useAdminNotifications() {
  const [feed, setFeed] = useState<NotificationFeed>({ items: [], counts: {}, total: 0 });
  const [loading, setLoading] = useState(true);
  const [seenAt, setSeenAt] = useState<number>(() => readSeen());
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const refetch = useCallback(async () => {
    try {
      const data = await adminApi.get<NotificationFeed>('/notifications?limit=40');
      setFeed({
        items: Array.isArray(data.items) ? data.items : [],
        counts: data.counts || {},
        total: data.total || 0,
      });
    } catch {
      /* transient — keep last feed, try again next tick */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refetch();
    timer.current = setInterval(() => void refetch(), POLL_MS);
    const onVisible = () => { if (document.visibilityState === 'visible') void refetch(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      if (timer.current) clearInterval(timer.current);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refetch]);

  const unread = feed.items.filter((i) => Date.parse(i.created_at) > seenAt).length;

  const markAllRead = useCallback(() => {
    const now = new Date().toISOString();
    if (typeof window !== 'undefined') window.localStorage.setItem(SEEN_KEY, now);
    setSeenAt(Date.parse(now));
  }, []);

  const isUnread = useCallback(
    (n: AdminNotification) => Date.parse(n.created_at) > seenAt,
    [seenAt],
  );

  return { feed, loading, unread, markAllRead, isUnread, refetch };
}
