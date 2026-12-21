// Snapshot of joshifashion.com products. Replace with an API (WooCommerce REST) later.
const U = 'https://joshifashion.com/wp-content/uploads/';
const p = (slug, cat, name, price, mrp, a, b, from, type, fabric) => ({
  slug, cat, name, price, mrp, from, type, fabric,
  images: [a, b].filter(Boolean).map((x) => U + x),
});
// New arrival helper: slug, name, price, mrp, image, type, fabric
const n = (slug, name, price, mrp, img, type, fabric) =>
  p(slug, 'new', name, price, mrp, img, null, false, type, fabric);

export const site = 'https://joshifashion.com';
export const banner = U + '2026/11/1001637598-1024x384.png';
export const welcomeCode = 'WELCOME100';
export const phone = '919764002151';

export const cats = {
  new: 'New Arrivals',
  women: "Women's Wear",
  kids: 'Kids Wear',
  beauty: 'Beauty',
  jewellery: 'Jewellery',
  watches: 'Watches',
  bags: 'Bags',
};

// Product types used by the listing filters and category tiles.
export const types = {
  saree: 'Sarees',
  lehenga: 'Lehenga Choli',
  kurta: 'Kurta & Palazzo Sets',
  anarkali: 'Anarkali & Gowns',
  coord: 'Co-ord Sets',
  skirt: 'Skirts',
  dupatta: 'Dupattas',
  leggings: 'Leggings',
};

export const products = [
  n('black-heavy-marshmallow-zari-border-saree', 'Black Heavy Marshmallow Zari Border Saree', 1099, 1999, '2026/01/photo_2026-01-25_16-46-04.jpg', 'saree', 'Zari'),
  n('purple-fendy-satin-swarovski-saree', 'Purple Fendy Satin Swarovski Saree', 1199, 1999, '2026/01/photo_2026-01-25_16-11-40.jpg', 'saree', 'Satin'),
  n('zaria-luxe-sequins-kurti-plazzo-set', 'Zaria Luxe Sequins Kurti Plazzo Set', 1699, 2499, '2025/09/photo_2025-09-28_18-47-02.jpg', 'kurta', 'Sequins'),
  n('lyra-womens-white-churidar-leggings-free-size-ethnic-wear', "Lyra Women's White Churidar Leggings, Free Size", 355, 499, '2025/12/418ostYEpFL._SY741_.jpg', 'leggings', 'Cotton blend'),
  n('starlit-grace-fox-georgette-embroidered-gown-set', 'Starlit Grace Fox Georgette Embroidered Gown Set', 1499, 2499, '2025/09/photo_2025-09-28_18-01-26.jpg', 'anarkali', 'Georgette'),
  n('premium-organza-dupatta-for-women-girls-elegant-peach-chunni', 'Premium Organza Dupatta, Elegant Peach Chunni', 199, 799, '2025/12/Dupatta-O-S-MF.png', 'dupatta', 'Organza'),
  n('womens-festival-fox-georgette-lehenga-choli-set', "Women's Festival Fox Georgette Lehenga Choli Set", 1979, 2199, '2025/04/photo_6298439454070786148_y.jpg', 'lehenga', 'Georgette'),
  n('vibrant-rainbow-border-skirt', 'Vibrant Rainbow Border Skirt', 999, 1699, '2025/08/WhatsApp-Image-2025-08-07-at-2.26.47-PM-scaled.jpeg', 'skirt', 'Cotton blend'),
  n('real-mirror-work-chinon-palazzo-set-with-dupatta', 'Real Mirror Work Chinon Palazzo Set with Dupatta', 1549, 2499, '2026/05/photo_2026-05-02_23-39-10.jpg', 'kurta', 'Chinon'),
  n('beautiful-pure-chanderi-lehenga-chunni-set-with-zari-weaving-bandhej-dupatta', 'Pure Chanderi Lehenga Chunni Set with Bandhej Dupatta', 1799, 1999, '2025/04/photo_6298439454070786152_y.jpg', 'lehenga', 'Chanderi'),
  n('mirror-work-printed-lehenga-choli-set', 'Mirror Work Printed Lehenga Choli Set', 1699, 2199, '2025/08/WhatsApp-Image-2025-08-12-at-2.01.30-PM.jpeg', 'lehenga', 'Cotton blend'),
  n('ethnic-rayon-lehenga-set-with-fancy-kutchi-top', 'Ethnic Rayon Lehenga Set with Fancy Kutchi Top', 2899, 3899, '2025/08/WhatsApp-Image-2025-08-21-at-11.17.47_35a849dd.jpg', 'lehenga', 'Rayon'),
  n('organic-banarasi-lichi-silk-elegant-saree', 'Organic Banarasi Lichi Silk Elegant Saree', 599, 1199, '2026/05/photo_2026-05-02_22-55-02.jpg', 'saree', 'Silk'),
  n('womens-rayon-co-ord-set-3-vibrant-colors', "Women's Rayon Co-ord Set, 3 Vibrant Colours", 699, 1399, '2025/09/WhatsApp-Image-2025-09-03-at-09.48.41_cfa7ec1f.jpg', 'coord', 'Rayon'),
  n('designer-faux-georgette-embroidered-anarkali', 'Designer Faux Georgette Embroidered Anarkali', 1399, 2399, '2026/05/photo_2026-05-02_23-42-51.jpg', 'anarkali', 'Georgette'),
  n('royal-weave-soft-silk-saree', 'Royal Weave Soft Silk Saree', 1299, 2499, '2025/10/photo_2025-10-06_15-13-31.jpg', 'saree', 'Silk'),
  p('karwa-glow-chinon-dulhan-design-saree', 'new', 'Karwa Glow Chinon Dulhan Design Saree', 1299, 2499, '2025/09/photo_2025-09-28_13-50-59.jpg', '2025/09/photo_2025-09-28_13-50-57.jpg', false, 'saree', 'Chinon'),
  p('sanganeri-print-anarkali-kurta-set-cotton-malmal-dupatta', 'new', 'Sanganeri Print Anarkali Kurta Set', 1399, null, '2025/09/WhatsApp-Image-2025-09-06-at-16.00.49_0b22da88.jpg', null, true, 'anarkali', 'Cotton'),
  p('luxury-corset-lehenga-set-for-women', 'new', 'Luxury Corset Lehenga Set', 2599, 3999, '2025/08/WhatsApp-Image-2025-08-08-at-11.36.55-AM.jpeg', '2025/08/WhatsApp-Image-2025-08-08-at-11.37.24-AM.jpeg', false, 'lehenga', null),
  p('tussar-silk-floral-foil-print-lehenga-choli', 'women', 'Tussar Silk Floral Foil Print Lehenga Choli', 1999, 2999, '2025/08/WhatsApp-Image-2025-08-12-at-12.35.49-PM.jpeg', null, false, 'lehenga', 'Silk'),
  p('off-white-kora-cotton-embroidered-gown', 'women', 'Off-White Kora Cotton Embroidered Gown', 1599, 1999, '2025/08/WhatsApp-Image-2025-08-06-at-5.06.35-PM-scaled.jpeg', null, false, 'anarkali', 'Cotton'),
  p('gulnaz-grace-floral-cotton-kurta-sharara-set', 'kids', 'Gulnaz Grace Floral Cotton Kurta Sharara Set', 1399, 1999, '2025/09/WhatsApp-Image-2025-09-29-at-16.28.16_9b2e383c.jpg'),
  p('beautiful-embroidered-cotton-sharara-set-for-girls', 'kids', 'Embroidered Cotton Sharara Set for Girls', 1599, 2199, '2025/08/WhatsApp-Image-2025-08-22-at-20.22.25_48d7c66c.jpg'),
  p('wow-skin-science-sunscreen-gel-for-all-skin-types-spf-55', 'beauty', 'WOW Sunscreen Gel SPF 55', 384, 549, '2025/06/61zTNEfrvdL._SL1100_.jpg'),
  p('green-meenakari-kundan-bridal-set', 'jewellery', 'Green Meenakari Kundan Bridal Set', 399, 999, '2025/03/Gemini_Generated_Image_w5kolqw5kolqw5ko.png', '2025/03/1740916414454.png'),
  p('pearl-multilayer-kundan-choker-necklace-earring-set', 'jewellery', 'Pearl Multilayer Kundan Choker Set', 399, 999, '2025/03/Choker-2.jpg'),
  p('daniel-wellington-petite-lumine-womens-watch', 'watches', 'Daniel Wellington Petite Lumine Watch', 2199, 2999, '2025/08/WhatsApp-Image-2025-08-05-at-16.19.34_e4fb8ff5.jpg'),
  p('premium-collection-elegant-handy-sling-bags', 'bags', 'Elegant Handy Sling Bags', 1399, 1799, '2025/07/WhatsApp-Image-2025-07-24-at-4.53.01-PM.jpeg'),
];

export const discount = (x) => (x.mrp ? Math.round((1 - x.price / x.mrp) * 100) : 0);
