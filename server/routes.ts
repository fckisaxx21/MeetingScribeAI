import type { Express } from "express";
import { createServer } from "http";
import { stripeService } from "./stripeService";
import { mercadopagoService } from "./mercadopagoService";
import { emailService } from "./emailService";
import { authService } from "./authService";
import { db } from "./db";
import { orders } from "@shared/schema";
import { eq } from "drizzle-orm";

export async function registerRoutes(app: Express) {
  // Auth endpoints
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, isAdmin } = req.body;
      const user = await authService.register(email, password, isAdmin);
      res.json({ id: user.id, email: user.email, isAdmin: user.isAdmin });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await authService.login(email, password);
      res.json({ id: user.id, email: user.email, isAdmin: user.isAdmin });
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  });

  // Mercado Pago checkout endpoint
  app.post("/api/checkout-mercadopago", async (req, res) => {
    try {
      const { items, buyerEmail } = req.body;

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Items are required" });
      }

      if (!buyerEmail) {
        return res.status(400).json({ error: "Buyer email is required" });
      }

      const successUrl = `${req.protocol}://${req.get('host')}/sucesso`;
      const cancelUrl = `${req.protocol}://${req.get('host')}/carrinho`;

      const preference = await mercadopagoService.createPreference(items, buyerEmail, successUrl, cancelUrl);

      // Send confirmation email to buyer
      const total = items.reduce((sum: number, item: any) => sum + parseFloat(item.price) * item.quantity, 0);
      await emailService.sendOrderConfirmation(buyerEmail, { items, total });

      res.json({ url: preference.init_point });
    } catch (error: any) {
      console.error("Mercado Pago error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Stripe checkout endpoint (keep for compatibility)
  app.post("/api/checkout", async (req, res) => {
    try {
      const { items, paymentMethod = 'card' } = req.body;

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Items are required" });
      }

      const successUrl = `${req.protocol}://${req.get('host')}/sucesso`;
      const cancelUrl = `${req.protocol}://${req.get('host')}/carrinho`;

      const session = await stripeService.createCheckoutSession(items, successUrl, cancelUrl, paymentMethod);

      res.json({ url: session.url });
    } catch (error: any) {
      console.error("Stripe error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Get sales (admin only)
  app.get("/api/sales", async (req, res) => {
    try {
      const adminId = req.headers['x-admin-id'] as string;
      if (!adminId) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const adminUser = await authService.getUserById(adminId);
      if (!adminUser || !adminUser.isAdmin) {
        return res.status(403).json({ error: "Not an admin" });
      }

      const sales = await db.select().from(orders).where(eq(orders.merchantId, adminId));
      res.json({ sales });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return createServer(app);
}
