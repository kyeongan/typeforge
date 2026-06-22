import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "total-price",
  title: "The Missing Await",
  difficulty: "intermediate",
  topics: ["async", "debugging"],
  kind: "debug",
  estMinutes: 8,
  prompt: `\`totalPrice\` should add up the discounted price of every line item and resolve with the total. Instead it always resolves with **0**.

The helper \`getDiscountedPrice\` is correct — don't change it. The bug is in how \`totalPrice\` awaits. Fix it.`,
  starterCode: `interface LineItem {
  price: number;
  qty: number;
}

// Provided — applies a 10% discount, resolving asynchronously.
function getDiscountedPrice(price: number, qty: number): Promise<number> {
  return new Promise((resolve) => setTimeout(() => resolve(price * qty * 0.9), 5));
}

async function totalPrice(items: LineItem[]): Promise<number> {
  let total = 0;
  items.forEach(async (item) => {
    total += await getDiscountedPrice(item.price, item.qty);
  });
  return total;
}`,
  tests: `test("totals the discounted line items", async () => {
  const items = [
    { price: 100, qty: 1 },
    { price: 50, qty: 2 },
  ];
  // (100*1 + 50*2) * 0.9 = 180
  expect(await totalPrice(items)).toBeCloseTo(180);
});
test("returns 0 for no items", async () => {
  expect(await totalPrice([])).toBe(0);
});`,
  solution: `interface LineItem {
  price: number;
  qty: number;
}

function getDiscountedPrice(price: number, qty: number): Promise<number> {
  return new Promise((resolve) => setTimeout(() => resolve(price * qty * 0.9), 5));
}

async function totalPrice(items: LineItem[]): Promise<number> {
  let total = 0;
  for (const item of items) {
    total += await getDiscountedPrice(item.price, item.qty);
  }
  return total;
}`,
  hints: [
    "Array.prototype.forEach does not wait for async callbacks — it returns immediately.",
    "Use a for...of loop so each await actually pauses before the function returns.",
  ],
};

export default challenge;
