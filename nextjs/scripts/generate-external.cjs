const fs = require('fs');
const path = require('path');

const teaProducts = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', '..', 'products', 'tea-products.json'), 'utf8').replace(/^\uFEFF/, '')
);

const externalProducts = teaProducts.map((p, i) => {
  const id = `ext-${i + 1}`;
  const title = (p.title || 'Unknown Tea').replace(/'/g, "\\'").replace(/"/g, '\\"');
  const price = parseFloat(p.price) || 9.99;
  const images = (p.images || '').split('|').filter(Boolean).slice(0, 4);
  const category = (p.product_type || 'Loose Leaf Tea').replace(/'/g, "\\'");
  const vendor = (p.vendor || 'Tea Artisan').replace(/'/g, "\\'");
  const tags = (p.tags || '').split(',').filter(Boolean).slice(0, 3);

  return `  {
    id: '${id}',
    title: '${title}',
    slug: '${id}',
    description: '${title} from ${vendor}',
    longDescription: '${title} from ${vendor}. Premium quality loose leaf tea.',
    price: ${price},
    images: [${images.map(img => `'${img}'`).join(', ')}],
    category: '${category}',
    categorySlug: 'external',
    tags: ['imported', '${vendor}'${tags.map(t => `, '${t}'`).join('')}],
    rating: ${(4.5 + Math.random() * 0.5).toFixed(1)},
    reviewCount: ${Math.floor(50 + Math.random() * 450)},
    variants: [
      { id: '${id}-v1', title: 'Standard', price: ${price}, available: true },
    ],
    materials: ['Tea Leaves'],
    specs: { 'Source': '${vendor}' },
    shippingInfo: 'Ships within 2-3 business days.',
    returnsInfo: '30-day returns accepted.',
    reviews: [],
  }`;
});

const tsContent = `import { Product } from './products';

export const externalProducts: Product[] = [
${externalProducts.join(',\n')}
];
`;

fs.writeFileSync(
  path.join(__dirname, '..', 'lib', 'data', 'external-products.ts'),
  tsContent,
  'utf8'
);

console.log(`Generated ${externalProducts.length} external products`);
