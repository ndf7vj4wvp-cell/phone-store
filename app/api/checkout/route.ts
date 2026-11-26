import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// On initialise Stripe avec la clé secrète.
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  try {
    const { items } = await req.json();

    // On formate les articles pour Stripe
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'eur',
        product_data: {
          name: item.nom,
          images: [item.image],
        },
        unit_amount: item.prix * 100, // Stripe veut le prix en centimes
      },
      quantity: 1,
    }));

    // On crée la session de paiement
    const session = await stripe.checkout.sessions.create({
      // ⚠️ La ligne payment_method_types a été SUPPRIMÉE
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
    });

    // On renvoie l'URL de paiement au site
    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}