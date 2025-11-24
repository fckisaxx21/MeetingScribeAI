import nodemailer from 'nodemailer';

let transporter: any = null;

export function getEmailTransporter() {
  if (!transporter) {
    const emailUser = process.env.EMAIL_USER;
    const emailPassword = process.env.EMAIL_PASSWORD;
    
    if (!emailUser || !emailPassword) {
      console.warn('Email credentials not configured');
      return null;
    }

    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPassword,
      },
    });
  }
  return transporter;
}

export class EmailService {
  async sendOrderConfirmation(buyerEmail: string, orderDetails: any) {
    try {
      const transporter = getEmailTransporter();
      
      if (!transporter) {
        console.warn('Email transporter not available');
        return;
      }

      const html = `
        <h2>Obrigado pela sua compra!</h2>
        <p>Seu pedido foi recebido com sucesso.</p>
        <h3>Detalhes do Pedido:</h3>
        <ul>
          ${orderDetails.items.map((item: any) => `<li>${item.name} x${item.quantity} - R$ ${(parseFloat(item.price) * item.quantity).toFixed(2)}</li>`).join('')}
        </ul>
        <p><strong>Total: R$ ${orderDetails.total.toFixed(2)}</strong></p>
        <p>Você receberá uma confirmação de pagamento em breve.</p>
      `;

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: buyerEmail,
        subject: 'Confirmação de Pedido - L\'Essence Du Mug',
        html,
      });
      
      console.log(`Order confirmation email sent to ${buyerEmail}`);
    } catch (error: any) {
      console.error('Error sending order confirmation email:', error.message);
    }
  }

  async sendSaleNotification(merchantEmail: string, orderDetails: any) {
    try {
      const transporter = getEmailTransporter();
      
      if (!transporter) {
        console.warn('Email transporter not available');
        return;
      }

      const html = `
        <h2>Nova Venda!</h2>
        <p>Você recebeu um novo pedido.</p>
        <h3>Detalhes:</h3>
        <p><strong>Email do Cliente:</strong> ${orderDetails.buyerEmail}</p>
        <ul>
          ${orderDetails.items.map((item: any) => `<li>${item.name} x${item.quantity} - R$ ${(parseFloat(item.price) * item.quantity).toFixed(2)}</li>`).join('')}
        </ul>
        <p><strong>Total: R$ ${orderDetails.total.toFixed(2)}</strong></p>
        <p><strong>Status:</strong> ${orderDetails.status}</p>
      `;

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: merchantEmail,
        subject: 'Nova Venda - L\'Essence Du Mug',
        html,
      });
      
      console.log(`Sale notification email sent to ${merchantEmail}`);
    } catch (error: any) {
      console.error('Error sending sale notification email:', error.message);
    }
  }
}

export const emailService = new EmailService();
