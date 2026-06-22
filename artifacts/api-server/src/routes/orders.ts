import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

const ADMIN_USERNAMES = (process.env["ADMIN_USERNAMES"] ?? "")
  .split(",")
  .map((u) => u.trim())
  .filter(Boolean);

function isAdmin(username: string) {
  return ADMIN_USERNAMES.includes(username);
}

router.post("/orders", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const user = req.user!;
  const { robloxUsername, ttdAmount, robuxAmount } = req.body as {
    robloxUsername: string;
    ttdAmount: number;
    robuxAmount: number;
  };

  if (!robloxUsername || !ttdAmount || !robuxAmount) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }
  if (ttdAmount < 1 || ttdAmount > 100) {
    res.status(400).json({ error: "ttdAmount must be between 1 and 100" });
    return;
  }

  const [order] = await db
    .insert(ordersTable)
    .values({
      userId: user.id,
      username: user.username,
      robloxUsername,
      ttdAmount,
      robuxAmount,
    })
    .returning();

  res.status(201).json(order);
});

router.get("/orders", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const user = req.user!;
  const orders = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.userId, user.id))
    .orderBy(ordersTable.createdAt);

  res.json(orders);
});

router.get("/admin/orders", async (req, res) => {
  if (!req.isAuthenticated() || !isAdmin(req.user!.username)) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  const orders = await db
    .select()
    .from(ordersTable)
    .orderBy(ordersTable.createdAt);

  res.json(orders);
});

router.put("/admin/orders/:id/approve", async (req, res) => {
  if (!req.isAuthenticated() || !isAdmin(req.user!.username)) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  const id = parseInt(req.params["id"] ?? "0");
  const [order] = await db
    .update(ordersTable)
    .set({ status: "approved" })
    .where(eq(ordersTable.id, id))
    .returning();

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json(order);
});

router.put("/admin/orders/:id/reject", async (req, res) => {
  if (!req.isAuthenticated() || !isAdmin(req.user!.username)) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  const id = parseInt(req.params["id"] ?? "0");
  const [order] = await db
    .update(ordersTable)
    .set({ status: "rejected" })
    .where(eq(ordersTable.id, id))
    .returning();

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json(order);
});

export default router;
