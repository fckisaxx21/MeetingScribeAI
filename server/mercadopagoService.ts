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
  async createPreference(items: any[], buyerEmail: string, successUrl: string, cancelUrl: string) {
    const client = getMercadoPagoClient();
    const preference = new Preference(client);

    const preferenceData = {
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
    };

    const response = await preference.create({ body: preferenceData });
    return response;
  }
}

export const mercadopagoService = new MercadoPagoService();
