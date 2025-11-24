import type { Express } from "express";
import { createServer } from "http";
import { stripeService } from "./stripeService";

export async function registerRoutes(app: Express) {
  // Stripe checkout endpoint
  app.post("/api/checkout", async (req, res) => {
    try {
      const { items, paymentMethod = 'card' } = req.body;

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Items are required" });
      }

      if (!['card', 'pix'].includes(paymentMethod)) {
        return res.status(400).json({ error: "Invalid payment method" });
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

  return createServer(app);
}
