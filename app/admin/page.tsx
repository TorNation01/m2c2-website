"use client";

import { useCallback, useState } from "react";
import { Button } from "@/app/components/ui/Button";
import { Card } from "@/app/components/ui/Card";

type Dashboard = {
  referrals: { code: string; purchases: number; revenueCents: number; checkouts: number; landings: number }[];
  events: unknown[];
  newsletter: { total: number; active: number };
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Invalid password or admin disabled");
        setLoading(false);
        return;
      }
      const d = await fetch("/api/admin/data", { credentials: "include" }).then((r) => r.json());
      if (d.error) {
        setError(d.error);
        setLoading(false);
        return;
      }
      setData(d as Dashboard);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }, [password]);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const d = await fetch("/api/admin/data", { credentials: "include" }).then((r) => r.json());
      if (!d.error) setData(d as Dashboard);
    } finally {
      setLoading(false);
    }
  }, []);

  if (!data) {
    return (
      <div className="mx-auto max-w-md px-4 py-24">
        <h1 className="font-display text-2xl font-bold text-[var(--color-text)]">Admin</h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">Referral aggregates and newsletter counts. Set ADMIN_PASSWORD on the server.</p>
        <Card className="mt-8 space-y-4 p-6">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm"
          />
          {error ? <p className="text-sm text-[var(--color-error)]">{error}</p> : null}
          <Button type="button" variant="primary" className="w-full" disabled={loading} onClick={() => void login()}>
            {loading ? "…" : "Unlock"}
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-2xl font-bold text-[var(--color-text)]">Referrals &amp; newsletter</h1>
        <Button type="button" variant="secondary" onClick={() => void refresh()} disabled={loading}>
          Refresh
        </Button>
      </div>

      <Card className="mt-8 overflow-x-auto p-6">
        <h2 className="font-display text-lg font-semibold text-[var(--color-text)]">Referral codes (aggregated)</h2>
        <table className="mt-4 w-full text-left text-sm text-[var(--color-text-secondary)]">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-[var(--color-text)]">
              <th className="py-2 pr-4">Code</th>
              <th className="py-2 pr-4">Landings</th>
              <th className="py-2 pr-4">Checkouts</th>
              <th className="py-2 pr-4">Purchases</th>
              <th className="py-2">Revenue (cents)</th>
            </tr>
          </thead>
          <tbody>
            {data.referrals.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-4 text-[var(--color-text-muted)]">
                  No referral events yet. Share ?ref=yourcode links.
                </td>
              </tr>
            ) : (
              data.referrals.map((r) => (
                <tr key={r.code} className="border-b border-[var(--color-border)]/60">
                  <td className="py-2 pr-4 font-mono text-[var(--color-primary)]">{r.code}</td>
                  <td className="py-2 pr-4">{r.landings}</td>
                  <td className="py-2 pr-4">{r.checkouts}</td>
                  <td className="py-2 pr-4">{r.purchases}</td>
                  <td className="py-2">{r.revenueCents}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>

      <Card className="mt-6 p-6">
        <h2 className="font-display text-lg font-semibold text-[var(--color-text)]">Newsletter</h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Subscribers: <strong className="text-[var(--color-text)]">{data.newsletter.total}</strong> · Active (not
          unsubscribed):{" "}
          <strong className="text-[var(--color-text)]">{data.newsletter.active}</strong>
        </p>
      </Card>

      <p className="mt-8 text-xs text-[var(--color-text-muted)]">
        Manual referral codes: use any alphanumeric slug in <code className="rounded bg-white/5 px-1">?ref=code</code>.
        Cron: call <code className="rounded bg-white/5 px-1">GET /api/cron/newsletter-drip</code> with{" "}
        <code className="rounded bg-white/5 px-1">Authorization: Bearer CRON_SECRET</code> for day 3/7/14 emails.
      </p>
    </div>
  );
}
