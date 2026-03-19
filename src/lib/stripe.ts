// TODO: Initialize real Stripe client
// import { loadStripe } from "@stripe/stripe-js";
// export const stripe = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export const PRO_PRICE_ID = "price_todo"; // TODO: replace with real Stripe price ID
export const PRO_MONTHLY_PRICE = 14.99;

export async function redirectToCheckout(): Promise<void> {
  // TODO: const stripe = await loadStripe(...)
  // await stripe.redirectToCheckout({ lineItems: [{ price: PRO_PRICE_ID, quantity: 1 }], mode: "subscription" })
  alert("Stripe checkout coming soon!");
}
