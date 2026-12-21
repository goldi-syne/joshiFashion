// Snapshot of the joshifashion.com homepage. Replace with an API later.
const U='https://joshifashion.com/wp-content/uploads/';
const p=(slug,cat,name,price,mrp,a,b,from)=>({slug,cat,name,price,mrp,from,images:[a,b].filter(Boolean).map(x=>U+x)});
export const site='https://joshifashion.com';
export const banner=U+'2026/11/1001637598-1024x384.png';
export const cats={new:'New Arrivals',women:"Women's Wear",kids:'Kids Wear',beauty:'Beauty',jewellery:'Jewellery',watches:'Watches',bags:'Bags'};
export const products=[
p('karwa-glow-chinon-dulhan-design-saree','new','Karwa Glow Chinon Dulhan Design Saree',1299,2499,'2025/09/photo_2025-09-28_13-50-59.jpg','2025/09/photo_2025-09-28_13-50-57.jpg'),
p('sanganeri-print-anarkali-kurta-set-cotton-malmal-dupatta','new','Sanganeri Print Anarkali Kurta Set',1399,null,'2025/09/WhatsApp-Image-2025-09-06-at-16.00.49_0b22da88.jpg',null,true),
p('luxury-corset-lehenga-set-for-women','new','Luxury Corset Lehenga Set',2599,3999,'2025/08/WhatsApp-Image-2025-08-08-at-11.36.55-AM.jpeg','2025/08/WhatsApp-Image-2025-08-08-at-11.37.24-AM.jpeg'),
p('tussar-silk-floral-foil-print-lehenga-choli','women','Tussar Silk Floral Foil Print Lehenga Choli',1999,2999,'2025/08/WhatsApp-Image-2025-08-12-at-12.35.49-PM.jpeg'),
p('off-white-kora-cotton-embroidered-gown','women','Off-White Kora Cotton Embroidered Gown',1599,1999,'2025/08/WhatsApp-Image-2025-08-06-at-5.06.35-PM-scaled.jpeg'),
p('gulnaz-grace-floral-cotton-kurta-sharara-set','kids','Gulnaz Grace Floral Cotton Kurta Sharara Set',1399,1999,'2025/09/WhatsApp-Image-2025-09-29-at-16.28.16_9b2e383c.jpg'),
p('beautiful-embroidered-cotton-sharara-set-for-girls','kids','Embroidered Cotton Sharara Set for Girls',1599,2199,'2025/08/WhatsApp-Image-2025-08-22-at-20.22.25_48d7c66c.jpg'),
p('wow-skin-science-sunscreen-gel-for-all-skin-types-spf-55','beauty','WOW Sunscreen Gel SPF 55',384,549,'2025/06/61zTNEfrvdL._SL1100_.jpg'),
p('green-meenakari-kundan-bridal-set','jewellery','Green Meenakari Kundan Bridal Set',399,999,'2025/03/Gemini_Generated_Image_w5kolqw5kolqw5ko.png','2025/03/1740916414454.png'),
p('pearl-multilayer-kundan-choker-necklace-earring-set','jewellery','Pearl Multilayer Kundan Choker Set',399,999,'2025/03/Choker-2.jpg'),
p('daniel-wellington-petite-lumine-womens-watch','watches','Daniel Wellington Petite Lumine Watch',2199,2999,'2025/08/WhatsApp-Image-2025-08-05-at-16.19.34_e4fb8ff5.jpg'),
p('premium-collection-elegant-handy-sling-bags','bags','Elegant Handy Sling Bags',1399,1799,'2025/07/WhatsApp-Image-2025-07-24-at-4.53.01-PM.jpeg')];
