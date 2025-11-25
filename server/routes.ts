import type { Express } from "express";
import { createServer } from "http";
import { isAuthenticated } from "./replitAuth";
import { stripeService } from "./stripeService";
import { mercadopagoService } from "./mercadopagoService";
import { emailService } from "./emailService";

export async function registerRoutes(app: Express) {

  // Auth endpoint - get current user (Replit Auth)
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { storage } = await import("./storage");
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error: any) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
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

      res.json({ sales: [] });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return createServer(app);
}
