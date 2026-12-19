import { shopifyConfigured, storefront } from '../../../lib/shopify.mjs';

export async function POST(request) {
  if (!shopifyConfigured()) return Response.json({ error: 'Checkout is unavailable.' }, { status: 503 });
  const body = await request.json().catch(() => null);
  const lines = body?.lines;
  if (!Array.isArray(lines) || !lines.length || lines.length > 100 || lines.some(line =>
    !line || !/^gid:\/\/shopify\/ProductVariant\/\d+$/.test(line.merchandiseId) ||
    !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 99
  )) {
    return Response.json({ error: 'Check the items and quantities in your bag.' }, { status: 400 });
  }

  try {
    const data = await storefront(`
      mutation Checkout($input: CartInput!) {
        cartCreate(input: $input) {
          cart { checkoutUrl totalQuantity }
          userErrors { message }
          warnings { message }
        }
      }`, { input: { lines: lines.map(({ merchandiseId, quantity }) => ({ merchandiseId, quantity })) } });
    const { cart, userErrors, warnings } = data.cartCreate;
    if (!cart?.checkoutUrl || userErrors.length || warnings.length ||
        cart.totalQuantity !== lines.reduce((count, line) => count + line.quantity, 0)) {
      const error = userErrors[0]?.message || warnings[0]?.message || 'Some items are no longer available in that quantity.';
      return Response.json({ error }, { status: 409 });
    }
    return Response.json({ checkoutUrl: cart.checkoutUrl });
  } catch {
    return Response.json({ error: 'Could not connect to Shopify checkout. Please try again.' }, { status: 502 });
  }
}
