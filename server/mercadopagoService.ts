import { MercadoPagoConfig, Preference } from 'mercadopago';

let client: MercadoPagoConfig | null = null;

export function getMercadoPagoClient() {
  if (!client) {
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
    if (!accessToken) {
      throw new Error('MERCADOPAGO_ACCESS_TOKEN environment variable not set');
    }
    client = new MercadoPagoConfig({ accessToken });
  }
  return client;
}

export class MercadoPagoService {
  async createPreference(items: any[], buyerEmail: string, successUrl: string, cancelUrl: string, paymentMethod?: string) {
    const client = getMercadoPagoClient();
    const preference = new Preference(client);

    const preferenceData: any = {
      items: items.map((item) => ({
        id: item.name,
        title: item.name,
        description: item.name,
        unit_price: parseFloat(item.price),
        quantity: item.quantity,
        currency_id: 'BRL',
      })),
      payer: {
        email: buyerEmail,
      },
      back_urls: {
        success: successUrl,
        failure: cancelUrl,
        pending: cancelUrl,
      },
      external_reference: `order-${Date.now()}`,
      auto_return: 'approved' as const,
      notification_url: `${successUrl.split('/sucesso')[0]}/api/mercadopago/webhook`,
    };

    // Force PIX payment method if requested
    if (paymentMethod === 'pix') {
      preferenceData.payment_methods = {
        excluded_payment_methods: [
          { id: 'ticket' },
          { id: 'atm' },
          { id: 'prepaid_card' },
          { id: 'account_money' },
          { id: 'credit_card' },
          { id: 'debit_card' },
        ],
      };
      preferenceData.payment_method_id = 'pix';
    }

    try {
      const response = await preference.create({ body: preferenceData });
      return response;
    } catch (error: any) {
      console.error("Mercado Pago Preference Error:", {
        message: error.message,
        code: error.code,
        status: error.status,
        details: error,
      });
      throw new Error(`Mercado Pago error: ${error.message || 'Failed to create preference'}`);
    }
  }
}

export const mercadopagoService = new MercadoPagoService();
