
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  try {
    if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_PRICE_ID) {
      return res.status(503).json({ error: 'Checkout is not configured' });
    }
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    const { quantity = 1 } = req.body || {};
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return res.status(400).json({ error: 'Quantity must be an integer from 1 to 10' });
    }
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        { price: process.env.STRIPE_PRICE_ID, quantity }
      ],
      success_url: `${process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000'}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000'}/cancel`
    });
    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Stripe error' });
  }
}
