import type { Express } from "express";
import { createServer } from "http";
import { stripeService } from "./stripeService";
import { mercadopagoService } from "./mercadopagoService";
import { emailService } from "./emailService";
import { authService } from "./authService";
import { OAuth2Client } from "google-auth-library";

export async function registerRoutes(app: Express) {
  // Google OAuth client
  const googleClient = new OAuth2Client(process.env.VITE_GOOGLE_CLIENT_ID);

  // Auth endpoints
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, adminToken } = req.body;
      const user = await authService.register(email, password, adminToken);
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

  app.post("/api/auth/google", async (req, res) => {
    try {
      const { token } = req.body;
      const ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: process.env.VITE_GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      if (!payload || !payload.email) {
        return res.status(400).json({ error: "Invalid Google token" });
      }

      const user = await authService.loginWithGoogle(payload.email);
      res.json({ id: user.id, email: user.email, isAdmin: user.isAdmin });
    } catch (error: any) {
      console.error("Google auth error:", error);
      res.status(401).json({ error: "Failed to authenticate with Google" });
    }
  });

  app.get("/api/google-login", (req, res) => {
    res.json({ 
      message: "Google OAuth setup. Use POST /api/auth/google with token",
      clientId: process.env.VITE_GOOGLE_CLIENT_ID
    });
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
      const paymentMethod = req.body.paymentMethod || 'pix';

      const preference = await mercadopagoService.createPreference(items, buyerEmail, successUrl, cancelUrl, paymentMethod);

      console.log("MP Preference Response:", {
        init_point: preference.init_point,
        id: preference.id,
      });

      // Send confirmation email to buyer (non-blocking)
      const total = items.reduce((sum: number, item: any) => sum + parseFloat(item.price) * item.quantity, 0);
      emailService.sendOrderConfirmation(buyerEmail, { items, total }).catch((err) => {
        console.error("Email error (non-blocking):", err.message);
      });

      const responseData: any = { url: preference.init_point };
      
      // Se for PIX, tenta extrair dados adicionais
      if (paymentMethod === 'pix' && preference.point_of_interaction) {
        // Mercado Pago pode retornar dados adicionais
        responseData.pix = preference.point_of_interaction.transaction_data?.qr_code_base64 || '';
      }
      
      console.log("Sending response:", responseData);
      res.json(responseData);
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
