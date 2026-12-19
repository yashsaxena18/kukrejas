import Store from './Store';
import inventory from './products.json';
import { loadCatalog, shopifyConfigured } from '../lib/shopify.mjs';

export const dynamic = 'force-dynamic';

export default async function Page() {
  if (!shopifyConfigured()) return <Store products={inventory} />;

  try {
    const products = await loadCatalog();
    return <Store products={products} shopify />;
  } catch (error) {
    console.error('Kukreja catalogue:', error.message);
    return <Store products={[]} shopify catalogUnavailable />;
  }
}
