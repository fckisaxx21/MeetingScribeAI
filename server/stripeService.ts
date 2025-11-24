import { getUncachableStripeClient } from './stripeClient';

export class StripeService {
  async createCheckoutSession(items: any[], successUrl: string, cancelUrl: string, paymentMethod: 'card' | 'pix' = 'card') {
    const stripe = await getUncachableStripeClient();
    
    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'brl',
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(parseFloat(item.price) * 100),
      },
      quantity: item.quantity,
    }));

    const paymentMethodTypes = paymentMethod === 'pix' ? ['boleto'] : ['card'];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: paymentMethodTypes as any,
      line_items: lineItems,
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      locale: 'pt-BR',
    });
    
    return session;
  }
}

export const stripeService = new StripeService();
