import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type StoredOrder = {
  orderNumber: string;
  paymentIntentId: string;
  email: string;
  amountReceived: number;
  currency: string;
  licenseKey: string;
  itemsSummary: string;
  createdAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const ordersFile = path.join(dataDir, "orders.json");

async function ensureDataDir() {
  await mkdir(dataDir, { recursive: true });
}

export async function saveOrder(order: StoredOrder): Promise<void> {
  await ensureDataDir();
  let list: StoredOrder[] = [];
  try {
    const raw = await readFile(ordersFile, "utf-8");
    list = JSON.parse(raw) as StoredOrder[];
  } catch {
    list = [];
  }
  list.push(order);
  await writeFile(ordersFile, JSON.stringify(list, null, 2), "utf-8");
}

export async function getOrderByPaymentIntent(
  paymentIntentId: string
): Promise<StoredOrder | undefined> {
  try {
    const raw = await readFile(ordersFile, "utf-8");
    const list = JSON.parse(raw) as StoredOrder[];
    return list.find((o) => o.paymentIntentId === paymentIntentId);
  } catch {
    return undefined;
  }
}
