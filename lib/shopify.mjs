const apiVersion = '2026-10';

export function shopifyConfigured() {
  return Boolean(process.env.SHOPIFY_STORE_DOMAIN);
}

export async function storefront(query, variables, cache = 0) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim();
  if (!domain || !/^[a-z0-9-]+\.myshopify\.com$/i.test(domain)) {
    throw new Error('Set SHOPIFY_STORE_DOMAIN to the store’s myshopify.com hostname.');
  }
  const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;
  const response = await fetch('https://' + domain + '/api/' + apiVersion + '/graphql.json', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Shopify-Storefront-Private-Token': token } : {}),
    },
    body: JSON.stringify({ query, variables }),
    ...(cache ? { next: { revalidate: cache } } : { cache: 'no-store' }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error('Shopify Storefront API returned HTTP ' + response.status);
  const result = await response.json();
  if (result.errors?.length || !result.data) throw new Error('Shopify rejected the storefront request.');
  return result.data;
}

const categories = ['Sarees', 'Suits', 'Kurtis', 'Lehengas', 'Indo-Western', 'Dupattas', 'Accessories', 'Wedding & Festive'];
const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const variantFields = `
  id title availableForSale selectedOptions { name value }
  price { amount currencyCode }
`;

function productView(product, variants) {
  const collectionNames = product.collections.nodes.map(collection => normalize(collection.title));
  const memberships = categories.filter(category => collectionNames.includes(normalize(category)));
  const category = memberships[0] || categories.find(name => normalize(name) === normalize(product.productType)) || 'Other';
  const first = variants.find(variant => variant.availableForSale) || variants[0];
  const color = first?.selectedOptions.find(option => ['color', 'colour'].includes(option.name.toLowerCase()))?.value || '';
  return {
    id: product.handle,
    name: product.title,
    category,
    memberships,
    color,
    fabric: product.fabric?.value || '',
    description: product.description,
    image: product.featuredImage?.url || '/product-placeholder.svg',
    price: Number(first?.price.amount || 0),
    currency: first?.price.currencyCode || 'INR',
    variants,
  };
}

export async function loadCatalog() {
  const products = [];
  let after = null;
  do {
    const data = await storefront(`
      query Catalogue($after: String, $withMetafields: Boolean!) {
        products(first: 50, after: $after, sortKey: CREATED_AT, reverse: true) {
          pageInfo { hasNextPage endCursor }
          nodes {
            id handle title description productType featuredImage { url }
            collections(first: 30) { nodes { title } }
            fabric: metafield(namespace: "custom", key: "fabric") @include(if: $withMetafields) { value }
            variants(first: 50) {
              pageInfo { hasNextPage endCursor }
              nodes { ${variantFields} }
            }
          }
        }
      }`, { after, withMetafields: Boolean(process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN) }, 60);
    for (const product of data.products.nodes) {
      let connection = product.variants;
      const variants = [...connection.nodes];
      while (connection.pageInfo.hasNextPage) {
        const extra = await storefront(`
          query MoreVariants($id: ID!, $after: String!) {
            product(id: $id) {
              variants(first: 100, after: $after) {
                pageInfo { hasNextPage endCursor }
                nodes { ${variantFields} }
              }
            }
          }`, { id: product.id, after: connection.pageInfo.endCursor }, 60);
        connection = extra.product.variants;
        variants.push(...connection.nodes);
      }
      products.push(productView(product, variants));
    }
    after = data.products.pageInfo.hasNextPage ? data.products.pageInfo.endCursor : null;
  } while (after);
  return products;
}
