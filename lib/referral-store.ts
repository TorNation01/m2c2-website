import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type ReferralEvent = {
  at: string;
  code: string;
  type: "landing" | "checkout_started" | "purchase";
  orderNumber?: string;
  paymentIntentId?: string;
  amountCents?: number;
  currency?: string;
};

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "referral-events.json");

async function ensureDir() {
  await mkdir(dataDir, { recursive: true });
}

export async function appendReferralEvent(ev: ReferralEvent): Promise<void> {
  await ensureDir();
  let list: ReferralEvent[] = [];
  try {
    list = JSON.parse(await readFile(filePath, "utf-8")) as ReferralEvent[];
  } catch {
    list = [];
  }
  list.push(ev);
  await writeFile(filePath, JSON.stringify(list, null, 2), "utf-8");
}

export async function loadReferralEvents(): Promise<ReferralEvent[]> {
  try {
    return JSON.parse(await readFile(filePath, "utf-8")) as ReferralEvent[];
  } catch {
    return [];
  }
}

export function aggregateByCode(events: ReferralEvent[]) {
  const map = new Map<string, { purchases: number; revenueCents: number; checkouts: number; landings: number }>();
  for (const e of events) {
    const cur = map.get(e.code) ?? { purchases: 0, revenueCents: 0, checkouts: 0, landings: 0 };
    if (e.type === "landing") cur.landings += 1;
    if (e.type === "checkout_started") cur.checkouts += 1;
    if (e.type === "purchase") {
      cur.purchases += 1;
      cur.revenueCents += e.amountCents ?? 0;
    }
    map.set(e.code, cur);
  }
  return Array.from(map.entries()).map(([code, v]) => ({ code, ...v }));
}
