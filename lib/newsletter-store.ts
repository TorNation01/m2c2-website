import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type NewsletterSubscriber = {
  email: string;
  subscribedAt: string;
  source: string;
  unsubscribed?: boolean;
  drip?: {
    day3?: boolean;
    day7?: boolean;
    day14?: boolean;
  };
};

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "newsletter-subscribers.json");

async function ensureDir() {
  await mkdir(dataDir, { recursive: true });
}

export async function loadSubscribers(): Promise<NewsletterSubscriber[]> {
  try {
    const raw = await readFile(filePath, "utf-8");
    return JSON.parse(raw) as NewsletterSubscriber[];
  } catch {
    return [];
  }
}

export async function saveSubscribers(list: NewsletterSubscriber[]): Promise<void> {
  await ensureDir();
  await writeFile(filePath, JSON.stringify(list, null, 2), "utf-8");
}

export async function upsertSubscriber(entry: NewsletterSubscriber): Promise<{ created: boolean }> {
  const list = await loadSubscribers();
  const i = list.findIndex((s) => s.email.toLowerCase() === entry.email.toLowerCase());
  if (i >= 0) {
    const row = list[i]!;
    if (row.unsubscribed) {
      list[i] = {
        ...row,
        ...entry,
        unsubscribed: false,
        drip: {},
      };
      await saveSubscribers(list);
      return { created: true };
    }
    return { created: false };
  }
  list.push(entry);
  await saveSubscribers(list);
  return { created: true };
}

export async function setUnsubscribed(email: string): Promise<boolean> {
  const list = await loadSubscribers();
  const row = list.find((s) => s.email.toLowerCase() === email.toLowerCase());
  if (!row) return false;
  row.unsubscribed = true;
  await saveSubscribers(list);
  return true;
}

export async function markDripSent(email: string, step: keyof NonNullable<NewsletterSubscriber["drip"]>): Promise<void> {
  const list = await loadSubscribers();
  const row = list.find((s) => s.email.toLowerCase() === email.toLowerCase());
  if (!row) return;
  row.drip = { ...row.drip, [step]: true };
  await saveSubscribers(list);
}
