// Mock catalogue. Images live in /public/images/products and are served as
// plain URLs, so the data stays a simple serialisable object (it is also
// what gets copied into the trolley and wishlist in localStorage).
//
// availability is derived from stock in getAvailability() rather than
// stored, so the two can never disagree.

// .png = transparent cut-out packshot, .jpg = full-bleed Unsplash photo.
// The card picks its layout from the extension (see isPhoto below).
const img = (name) => `/images/products/${name}.png`
const photo = (name) => `/images/products/${name}.jpg`

export const products = [
  // ---- Fruits & Vegetables -------------------------------------------
  {
    id: 'p001', name: 'Cavendish Bananas', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: img('bananas'), price: 24.99, originalPrice: 29.99, weight: '1kg', stock: 140, featured: true,
    rating: 4.7, reviews: 412, tags: ['local'],
    description: 'Sweet, creamy bananas ripened naturally and grown in the subtropical Tzaneen region of Limpopo. Perfect for lunchboxes, smoothies and banana bread.',
  },
  {
    id: 'p002', name: 'Royal Gala Apples', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: img('apples'), price: 39.99, originalPrice: null, weight: '1.5kg', stock: 85, featured: true,
    rating: 4.6, reviews: 238, tags: ['local'],
    description: 'Crisp, juicy Royal Gala apples from the orchards of Ceres in the Western Cape. Naturally sweet with a delicate floral aroma.',
  },
  {
    id: 'p003', name: 'Navel Oranges', brand: 'Citrusdal Growers', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: img('oranges'), price: 34.99, originalPrice: 42.99, weight: '2kg', stock: 60, featured: false,
    rating: 4.5, reviews: 176, tags: ['local'],
    description: 'Seedless, easy-peel navel oranges bursting with juice. Grown in the Citrusdal valley and packed within days of picking.',
  },
  {
    id: 'p004', name: 'Sweet Summer Mangoes', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: img('mangoes'), price: 49.99, originalPrice: 59.99, weight: '4 pack', stock: 6, featured: true,
    rating: 4.9, reviews: 302, tags: ['seasonal', 'local'],
    description: 'Fragrant, fibre-free mangoes from Hoedspruit at the peak of the summer season. Ready to eat within 1–2 days.',
  },
  {
    id: 'p005', name: 'Seedless Green Grapes', brand: 'Hex Valley', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: img('grapes'), price: 44.99, originalPrice: 54.99, weight: '500g', stock: 48, featured: true,
    rating: 4.8, reviews: 189, tags: ['seasonal'],
    description: 'Crunchy, honey-sweet seedless grapes from the Hex River Valley. Rinse, chill and enjoy straight from the punnet.',
  },
  {
    id: 'p006', name: 'Ripe Salad Tomatoes', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Vegetables',
    image: img('tomatoes'), price: 32.99, originalPrice: null, weight: '1kg', stock: 75, featured: false,
    rating: 4.4, reviews: 121, tags: ['local'],
    description: 'Deep-red, full-flavoured tomatoes for salads, sauces and Saturday-morning toasties.',
  },
  {
    id: 'p007', name: 'Crunchy Carrots', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Vegetables',
    image: img('carrots'), price: 16.99, originalPrice: null, weight: '1kg', stock: 120, featured: false,
    rating: 4.5, reviews: 98, tags: ['local'],
    description: 'Sweet, crunchy carrots, washed and ready for roasting, juicing or snacking.',
  },
  {
    id: 'p008', name: 'Washed Potatoes', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Vegetables',
    image: img('potatoes'), price: 34.99, originalPrice: 39.99, weight: '2kg', stock: 90, featured: false,
    rating: 4.3, reviews: 87, tags: [],
    description: 'All-rounder potatoes: fluffy when baked, golden when roasted and perfect for mash.',
  },
  {
    id: 'p009', name: 'Red Onions', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Vegetables',
    image: img('red-onions'), price: 22.99, originalPrice: null, weight: '1kg', stock: 110, featured: false,
    rating: 4.4, reviews: 64, tags: [],
    description: 'Mild, slightly sweet red onions, great raw in salads or caramelised for burgers.',
  },
  {
    id: 'p010', name: 'Fresh Spinach Bunch', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Salads & Herbs',
    image: img('spinach'), price: 19.99, originalPrice: null, weight: '350g', stock: 40, featured: true,
    rating: 4.6, reviews: 73, tags: ['organic'],
    description: 'Tender, deep-green organic spinach, harvested daily. Wilt into stews, blend into smoothies or sauté with garlic.',
  },

  // ---- Dairy & Eggs ---------------------------------------------------
  {
    id: 'p011', name: 'Free-range Large Eggs', brand: 'Fennel Farms', category: 'dairy-eggs', subcategory: 'Eggs',
    image: img('eggs'), price: 54.99, originalPrice: 62.99, weight: '12 pack', stock: 64, featured: true,
    rating: 4.8, reviews: 521, tags: ['free-range'],
    description: 'Large eggs from free-roaming hens on family farms in the Free State. Rich golden yolks, SPCA-approved standards.',
  },
  {
    id: 'p012', name: 'Spreadable Cream Cheese', brand: 'Tirolez', category: 'dairy-eggs', subcategory: 'Cheese',
    image: img('spreadable-cheese'), price: 69.99, originalPrice: null, weight: '400g', stock: 22, featured: false,
    rating: 4.5, reviews: 58, tags: [],
    description: 'Smooth, creamy and lightly salted. Spread on crackers and bagels, or stir into pasta sauces.',
  },

  // ---- Bakery ---------------------------------------------------------
  {
    id: 'p013', name: 'White Sandwich Loaf', brand: 'Fennel Bakery', category: 'bakery', subcategory: 'Bread',
    image: img('white-bread'), price: 18.99, originalPrice: null, weight: '700g', stock: 55, featured: false,
    rating: 4.4, reviews: 302, tags: ['baked-today'],
    description: 'A soft, sliced white loaf baked in-store every morning. The classic for school sandwiches.',
  },
  {
    id: 'p014', name: 'All-butter Croissants', brand: 'Fennel Bakery', category: 'bakery', subcategory: 'Pastries',
    image: img('croissants'), price: 49.99, originalPrice: 59.99, weight: '4 pack', stock: 18, featured: true,
    rating: 4.9, reviews: 267, tags: ['baked-today'],
    description: 'Flaky, golden croissants made with pure butter and laminated by hand. Warm for 3 minutes at 180°C.',
  },

  // ---- Rice, Pasta & Grains ------------------------------------------
  {
    id: 'p015', name: 'Extra Long Basmati Rice', brand: 'White Gold', category: 'rice-pasta-grains', subcategory: 'Rice',
    image: img('basmati-rice'), price: 189.99, originalPrice: 219.99, weight: '5kg', stock: 30, featured: true,
    rating: 4.7, reviews: 144, tags: [],
    description: 'Aged, aromatic basmati that cooks up fluffy and separate. Ideal for biryani, pilau and curry nights.',
  },
  {
    id: 'p016', name: 'Wholegrain Brown Rice', brand: 'Fennel Pantry', category: 'rice-pasta-grains', subcategory: 'Rice',
    image: img('brown-rice'), price: 39.99, originalPrice: null, weight: '1kg', stock: 45, featured: false,
    rating: 4.3, reviews: 52, tags: [],
    description: 'Nutty, wholesome brown rice, high in fibre. A great base for grain bowls.',
  },
  {
    id: 'p017', name: 'Organic White Quinoa', brand: 'Fennel Pantry', category: 'rice-pasta-grains', subcategory: 'Grains & Pulses',
    image: img('quinoa'), price: 79.99, originalPrice: 89.99, weight: '500g', stock: 26, featured: false,
    rating: 4.6, reviews: 81, tags: ['organic'],
    description: 'Protein-rich, gluten-free quinoa, pre-rinsed and ready in 15 minutes.',
  },
  {
    id: 'p018', name: 'Pearl Barley', brand: 'Fennel Pantry', category: 'rice-pasta-grains', subcategory: 'Grains & Pulses',
    image: img('pearl-barley'), price: 29.99, originalPrice: null, weight: '500g', stock: 0, featured: false,
    rating: 4.2, reviews: 27, tags: [],
    description: 'Hearty pearl barley for winter soups, stews and risotto-style dishes.',
  },

  // ---- Pantry ---------------------------------------------------------
  {
    id: 'p019', name: 'Stone-ground Cake Flour', brand: 'Grain Project', category: 'pantry', subcategory: 'Baking',
    image: img('cake-flour'), price: 54.99, originalPrice: null, weight: '2.5kg', stock: 38, featured: false,
    rating: 4.5, reviews: 46, tags: [],
    description: 'Finely milled cake flour for light sponges, scones and koeksisters.',
  },
  {
    id: 'p020', name: 'Cup-a-Soup Beef & Vegetable', brand: 'Knorr', category: 'pantry', subcategory: 'Sauces & Condiments',
    image: img('knorr-soup'), price: 26.99, originalPrice: 31.99, weight: '4 x 18g', stock: 80, featured: false,
    rating: 4.4, reviews: 133, tags: [],
    description: 'A warming instant soup. Just add boiling water and stir for a quick, comforting snack.',
  },
  {
    id: 'p021', name: '2-Minute Noodles Masala', brand: 'Maggi', category: 'pantry', subcategory: 'Tinned Food',
    image: img('maggi-noodles'), price: 34.99, originalPrice: null, weight: '4 x 70g', stock: 4, featured: false,
    rating: 4.3, reviews: 98, tags: [],
    description: 'Quick-cooking noodles with a spicy masala seasoning, ready in two minutes.',
  },

  // ---- Drinks ---------------------------------------------------------
  {
    id: 'p022', name: 'Coca-Cola Original', brand: 'Coca-Cola', category: 'beverages', subcategory: 'Cold Drinks',
    image: img('coca-cola'), price: 24.99, originalPrice: 27.99, weight: '1.5L', stock: 200, featured: true,
    rating: 4.8, reviews: 610, tags: [],
    description: 'The original, ice-cold refreshment. Best served with a braai.',
  },
  {
    id: 'p023', name: 'Fanta Orange', brand: 'Fanta', category: 'beverages', subcategory: 'Cold Drinks',
    image: img('fanta'), price: 22.99, originalPrice: null, weight: '1.5L', stock: 160, featured: false,
    rating: 4.6, reviews: 288, tags: [],
    description: 'Bright, bubbly and bursting with orange flavour.',
  },
  {
    id: 'p024', name: 'Sprite Lemon-Lime', brand: 'Sprite', category: 'beverages', subcategory: 'Cold Drinks',
    image: img('sprite'), price: 22.99, originalPrice: 25.99, weight: '1.5L', stock: 150, featured: false,
    rating: 4.5, reviews: 201, tags: [],
    description: 'Crisp, clean lemon-lime taste with no caffeine.',
  },

  // ---- Added in Phase 4 (photos: Unsplash) ------------------------
  {
    id: 'p025', name: 'Ripe & Ready Hass Avocados', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: photo('avocados'), price: 39.99, originalPrice: 49.99, weight: '4 pack', stock: 70, featured: true,
    rating: 4.7, reviews: 389, tags: ['local'],
    description: 'Creamy Hass avocados from Tzaneen, ripened for you and ready to eat tonight. Smash on toast or slice into salads.',
  },
  {
    id: 'p026', name: 'Sweet Strawberries', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: photo('strawberries'), price: 36.99, originalPrice: null, weight: '400g', stock: 35, featured: true,
    rating: 4.6, reviews: 214, tags: ['seasonal', 'local'],
    description: 'Juicy, sun-ripened strawberries from Stellenbosch. Picked at first light and chilled straight away.',
  },
  {
    id: 'p027', name: 'Eureka Lemons', brand: 'Citrusdal Growers', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: photo('lemons'), price: 24.99, originalPrice: null, weight: '1kg', stock: 80, featured: false,
    rating: 4.5, reviews: 77, tags: ['local'],
    description: 'Zesty, thin-skinned lemons for dressings, marinades and a squeeze over the braai.',
  },
  {
    id: 'p028', name: 'Broccoli Head', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Vegetables',
    image: photo('broccoli'), price: 21.99, originalPrice: 26.99, weight: '400g', stock: 50, featured: false,
    rating: 4.4, reviews: 61, tags: ['organic'],
    description: 'Tight, deep-green organic florets. Steam, roast or stir-fry in minutes.',
  },
  {
    id: 'p029', name: 'Mixed Sweet Peppers', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Vegetables',
    image: photo('mixed-peppers'), price: 34.99, originalPrice: null, weight: '4 pack', stock: 45, featured: false,
    rating: 4.6, reviews: 92, tags: [],
    description: 'Red, yellow, orange and green peppers: sweet, crunchy and colourful.',
  },
  {
    id: 'p030', name: 'Whole Seedless Watermelon', brand: 'Fennel Farms', category: 'fruits-vegetables', subcategory: 'Fresh Fruit',
    image: photo('watermelon'), price: 69.99, originalPrice: 84.99, weight: '4kg', stock: 7, featured: true,
    rating: 4.8, reviews: 143, tags: ['seasonal'],
    description: 'The taste of a South African summer. Crisp, sweet and seedless. Best served ice-cold.',
  },
  {
    id: 'p031', name: 'Matured Beef Sirloin Steaks', brand: 'Fennel Butchery', category: 'meat-poultry', subcategory: 'Beef',
    image: photo('sirloin-steaks'), price: 189.99, originalPrice: 229.99, weight: '500g', stock: 24, featured: true,
    rating: 4.8, reviews: 276, tags: ['local'],
    description: 'Grass-fed Karoo beef, aged for 21 days for tenderness and flavour. Hot pan or hot coals, 3 minutes a side.',
  },
  {
    id: 'p032', name: 'Free-range Chicken Breast Fillets', brand: 'Fennel Butchery', category: 'meat-poultry', subcategory: 'Chicken',
    image: photo('chicken-breasts'), price: 109.99, originalPrice: null, weight: '1kg', stock: 40, featured: true,
    rating: 4.6, reviews: 418, tags: ['free-range'],
    description: 'Skinless, boneless fillets from free-range chickens raised without routine antibiotics.',
  },
  {
    id: 'p033', name: 'Whole Free-range Chicken', brand: 'Fennel Butchery', category: 'meat-poultry', subcategory: 'Chicken',
    image: photo('whole-chicken'), price: 99.99, originalPrice: 114.99, weight: '1.6kg', stock: 18, featured: false,
    rating: 4.7, reviews: 188, tags: ['free-range'],
    description: 'The Sunday roast sorted. Rub with lemon, garlic and herbs and roast for 90 minutes.',
  },
  {
    id: 'p034', name: 'Beef & Apricot Sosaties', brand: 'Fennel Butchery', category: 'meat-poultry', subcategory: 'Braai & Boerewors',
    image: photo('beef-sosaties'), price: 119.99, originalPrice: 144.99, weight: '6 pack', stock: 20, featured: true,
    rating: 4.9, reviews: 233, tags: ['local'],
    description: 'Cape Malay-style sosaties: tender beef, dried apricots and onion in a gentle curry marinade. Braai-ready.',
  },
  {
    id: 'p035', name: 'Sticky BBQ Pork Ribs', brand: 'Fennel Butchery', category: 'meat-poultry', subcategory: 'Pork',
    image: photo('pork-ribs'), price: 149.99, originalPrice: null, weight: '1kg', stock: 15, featured: false,
    rating: 4.7, reviews: 167, tags: [],
    description: 'Slow-cooked and basted in a smoky barbecue glaze. Finish on the grill or in the oven.',
  },
  {
    id: 'p036', name: 'Karoo Lamb Leg Steaks', brand: 'Fennel Butchery', category: 'meat-poultry', subcategory: 'Lamb',
    image: photo('lamb-steaks'), price: 174.99, originalPrice: null, weight: '500g', stock: 5, featured: false,
    rating: 4.8, reviews: 98, tags: ['local'],
    description: 'Karoo lamb, naturally seasoned by the veld it grazes on. Rosemary, garlic and a hot fire is all it needs.',
  },
  {
    id: 'p037', name: 'Norwegian Salmon Fillets', brand: 'Fennel Fishmonger', category: 'fish-seafood', subcategory: 'Fresh Fish',
    image: photo('salmon-fillets'), price: 164.99, originalPrice: 189.99, weight: '250g', stock: 22, featured: true,
    rating: 4.8, reviews: 154, tags: [],
    description: 'Skin-on, pin-boned salmon fillets rich in omega-3. Pan-sear skin-side down until crisp.',
  },
  {
    id: 'p038', name: 'Wild Queen Prawns', brand: 'Fennel Fishmonger', category: 'fish-seafood', subcategory: 'Prawns & Shellfish',
    image: photo('queen-prawns'), price: 219.99, originalPrice: null, weight: '800g', stock: 12, featured: false,
    rating: 4.6, reviews: 86, tags: [],
    description: 'Large, sweet prawns, shell-on for maximum flavour. Grill with garlic butter and peri-peri.',
  },
  {
    id: 'p039', name: 'Whole Rainbow Trout', brand: 'Franschhoek Trout Co.', category: 'fish-seafood', subcategory: 'Fresh Fish',
    image: photo('rainbow-trout'), price: 129.99, originalPrice: 149.99, weight: '2 pack', stock: 0, featured: false,
    rating: 4.5, reviews: 41, tags: ['local'],
    description: 'Cleaned whole trout from the cold mountain streams of Franschhoek. Stuff with lemon and herbs and bake.',
  },
  {
    id: 'p040', name: 'Fresh Full Cream Milk', brand: 'Clover', category: 'dairy-eggs', subcategory: 'Milk',
    image: photo('full-cream-milk'), price: 36.99, originalPrice: null, weight: '2L', stock: 120, featured: true,
    rating: 4.7, reviews: 642, tags: [],
    description: 'Creamy, fresh full cream milk from grass-fed cows. Delivered chilled.',
  },
  {
    id: 'p041', name: 'Strawberry Yoghurt Pots', brand: 'Fennel Dairy', category: 'dairy-eggs', subcategory: 'Yoghurt',
    image: photo('strawberry-yoghurt'), price: 32.99, originalPrice: 37.99, weight: '4 x 100g', stock: 60, featured: false,
    rating: 4.5, reviews: 129, tags: [],
    description: 'Smooth yoghurt layered with real strawberry pieces. A lunchbox favourite.',
  },
  {
    id: 'p042', name: 'Double Cream Plain Yoghurt', brand: 'Fennel Dairy', category: 'dairy-eggs', subcategory: 'Yoghurt',
    image: photo('double-cream-yoghurt'), price: 54.99, originalPrice: null, weight: '1kg', stock: 38, featured: false,
    rating: 4.8, reviews: 201, tags: [],
    description: 'Thick, rich and gently tangy. Spoon over granola or use in curries and dips.',
  },
  {
    id: 'p043', name: 'Salted Farm Butter', brand: 'Fennel Dairy', category: 'dairy-eggs', subcategory: 'Butter & Cream',
    image: photo('salted-butter'), price: 74.99, originalPrice: 84.99, weight: '500g', stock: 44, featured: false,
    rating: 4.7, reviews: 175, tags: [],
    description: 'Churned from fresh cream with a pinch of sea salt. Proper butter for proper toast.',
  },
  {
    id: 'p044', name: 'Matured Gouda Cheese', brand: 'Fairview', category: 'dairy-eggs', subcategory: 'Cheese',
    image: photo('aged-gouda'), price: 89.99, originalPrice: null, weight: '400g', stock: 30, featured: true,
    rating: 4.8, reviews: 162, tags: ['local'],
    description: 'Aged for 6 months on the Paarl farm for a nutty, caramel depth. Perfect on a cheese board.',
  },
  {
    id: 'p045', name: 'Rye Sourdough Boule', brand: 'Fennel Bakery', category: 'bakery', subcategory: 'Bread',
    image: photo('rye-sourdough'), price: 54.99, originalPrice: null, weight: '800g', stock: 16, featured: true,
    rating: 4.9, reviews: 318, tags: ['baked-today'],
    description: 'Naturally leavened over 36 hours with a crackling crust and tangy, open crumb.',
  },
  {
    id: 'p046', name: 'Sliced Seed Loaf', brand: 'Fennel Bakery', category: 'bakery', subcategory: 'Bread',
    image: photo('seed-loaf'), price: 42.99, originalPrice: 49.99, weight: '700g', stock: 25, featured: false,
    rating: 4.6, reviews: 147, tags: ['baked-today'],
    description: 'Packed with sunflower, pumpkin, flax and sesame seeds. Sliced and ready for the toaster.',
  },
  {
    id: 'p047', name: 'Blueberry Muffins', brand: 'Fennel Bakery', category: 'bakery', subcategory: 'Cakes & Muffins',
    image: photo('blueberry-muffins'), price: 44.99, originalPrice: null, weight: '4 pack', stock: 20, featured: false,
    rating: 4.7, reviews: 109, tags: ['baked-today'],
    description: 'Tall, fluffy muffins bursting with blueberries and topped with crunchy sugar.',
  },
  {
    id: 'p048', name: 'Bronze-cut Spaghetti', brand: 'Fennel Kitchen', category: 'rice-pasta-grains', subcategory: 'Pasta',
    image: photo('spaghetti'), price: 32.99, originalPrice: null, weight: '500g', stock: 75, featured: false,
    rating: 4.6, reviews: 88, tags: [],
    description: 'Made with durum wheat and extruded through bronze dies for a rough texture that holds sauce.',
  },
  {
    id: 'p049', name: 'Fragrant Jasmine Rice', brand: 'Fennel Kitchen', category: 'rice-pasta-grains', subcategory: 'Rice',
    image: photo('jasmine-rice'), price: 64.99, originalPrice: 74.99, weight: '2kg', stock: 50, featured: false,
    rating: 4.5, reviews: 73, tags: [],
    description: 'Soft, slightly sticky Thai jasmine rice with a delicate floral aroma.',
  },
  {
    id: 'p050', name: 'Very Berry Gelato', brand: 'Fennel Kitchen', category: 'frozen', subcategory: 'Ice Cream',
    image: photo('gelato'), price: 79.99, originalPrice: 94.99, weight: '1L', stock: 26, featured: true,
    rating: 4.8, reviews: 196, tags: [],
    description: 'Silky, slow-churned gelato rippled with mixed berries. Made in small batches in Cape Town.',
  },
  {
    id: 'p051', name: 'Crispy Oven Chips', brand: 'Fennel Kitchen', category: 'frozen', subcategory: 'Chips & Sides',
    image: photo('oven-chips'), price: 44.99, originalPrice: null, weight: '1kg', stock: 64, featured: false,
    rating: 4.4, reviews: 152, tags: [],
    description: 'Golden, crispy chips with fluffy centres. 20 minutes in the oven or air fryer.',
  },
  {
    id: 'p052', name: 'Wood-fired Margherita Pizza', brand: 'Fennel Kitchen', category: 'frozen', subcategory: 'Ready Meals',
    image: photo('pizza'), price: 74.99, originalPrice: 89.99, weight: '450g', stock: 30, featured: false,
    rating: 4.5, reviews: 121, tags: [],
    description: 'Hand-stretched base, San Marzano tomatoes and fior di latte. Bakes from frozen in 10 minutes.',
  },
  {
    id: 'p053', name: 'Garden Peas', brand: 'Fennel Kitchen', category: 'frozen', subcategory: 'Frozen Vegetables',
    image: photo('garden-peas'), price: 34.99, originalPrice: null, weight: '1kg', stock: 90, featured: false,
    rating: 4.6, reviews: 84, tags: [],
    description: 'Sweet garden peas frozen within hours of picking to lock in flavour.',
  },
  {
    id: 'p054', name: 'Freshly Squeezed Orange Juice', brand: 'Ceres', category: 'beverages', subcategory: 'Juice',
    image: photo('orange-juice'), price: 42.99, originalPrice: null, weight: '1L', stock: 48, featured: true,
    rating: 4.7, reviews: 257, tags: ['local'],
    description: 'Nothing but pressed Valencia oranges. No added sugar, no concentrate.',
  },
  {
    id: 'p055', name: 'Organic Rooibos Tea', brand: 'Freshpak', category: 'beverages', subcategory: 'Tea & Coffee',
    image: photo('rooibos-tea'), price: 49.99, originalPrice: 56.99, weight: '80 bags', stock: 85, featured: true,
    rating: 4.9, reviews: 534, tags: ['organic', 'local'],
    description: 'Caffeine-free rooibos from the Cederberg mountains. South Africa’s favourite cup.',
  },
  {
    id: 'p056', name: 'Single-origin Coffee Beans', brand: 'Fennel Roastery', category: 'beverages', subcategory: 'Tea & Coffee',
    image: photo('coffee-beans'), price: 129.99, originalPrice: null, weight: '250g', stock: 32, featured: false,
    rating: 4.8, reviews: 166, tags: [],
    description: 'Ethiopian beans roasted in Joburg. Notes of blueberry, cocoa and jasmine.',
  },
  {
    id: 'p057', name: 'Still Spring Water', brand: 'Fennel Kitchen', category: 'beverages', subcategory: 'Water',
    image: photo('spring-water'), price: 19.99, originalPrice: 23.99, weight: '6 x 500ml', stock: 140, featured: false,
    rating: 4.5, reviews: 98, tags: [],
    description: 'Naturally filtered spring water from the Drakensberg.',
  },
  {
    id: 'p058', name: 'Sea Salt Kettle Chips', brand: 'Fennel Kitchen', category: 'snacks', subcategory: 'Chips',
    image: photo('potato-chips'), price: 29.99, originalPrice: 34.99, weight: '150g', stock: 90, featured: false,
    rating: 4.6, reviews: 211, tags: [],
    description: 'Thick-cut, hand-cooked potato chips with a satisfying crunch and a pinch of sea salt.',
  },
  {
    id: 'p059', name: '70% Dark Chocolate Slab', brand: 'Fennel Kitchen', category: 'snacks', subcategory: 'Chocolate',
    image: photo('dark-chocolate'), price: 44.99, originalPrice: null, weight: '100g', stock: 55, featured: true,
    rating: 4.8, reviews: 187, tags: [],
    description: 'Smooth, intense dark chocolate with notes of red fruit. Bean-to-bar, made in Durban.',
  },
  {
    id: 'p060', name: 'Roasted Almonds', brand: 'Fennel Kitchen', category: 'snacks', subcategory: 'Biltong & Nuts',
    image: photo('almonds'), price: 89.99, originalPrice: 104.99, weight: '400g', stock: 40, featured: false,
    rating: 4.7, reviews: 133, tags: [],
    description: 'Whole almonds, dry-roasted for extra crunch. A protein-packed snack.',
  },
  {
    id: 'p061', name: 'Deluxe Mixed Nuts', brand: 'Fennel Kitchen', category: 'snacks', subcategory: 'Biltong & Nuts',
    image: photo('mixed-nuts'), price: 99.99, originalPrice: null, weight: '400g', stock: 6, featured: false,
    rating: 4.6, reviews: 74, tags: [],
    description: 'Pecans, walnuts, almonds and hazelnuts. Unsalted and ready for snacking or baking.',
  },
  {
    id: 'p062', name: 'Chunky Choc Chip Cookies', brand: 'Fennel Bakery', category: 'snacks', subcategory: 'Biscuits & Rusks',
    image: photo('choc-chip-cookies'), price: 39.99, originalPrice: 46.99, weight: '12 pack', stock: 34, featured: false,
    rating: 4.8, reviews: 245, tags: ['baked-today'],
    description: 'Crisp edges, gooey centres and big chunks of milk chocolate.',
  },
  {
    id: 'p063', name: 'Golden Cornflakes', brand: 'Fennel Kitchen', category: 'breakfast', subcategory: 'Cereals',
    image: photo('cornflakes'), price: 49.99, originalPrice: null, weight: '750g', stock: 58, featured: false,
    rating: 4.4, reviews: 112, tags: [],
    description: 'Crisp, golden flakes of toasted maize. The classic bowl, fortified with vitamins and iron.',
  },
  {
    id: 'p064', name: 'Rolled Oats', brand: 'Jungle', category: 'breakfast', subcategory: 'Oats & Porridge',
    image: photo('rolled-oats'), price: 42.99, originalPrice: 49.99, weight: '1kg', stock: 70, featured: true,
    rating: 4.7, reviews: 398, tags: ['local'],
    description: 'Wholegrain rolled oats for creamy porridge, overnight oats and crunchy crumbles.',
  },
  {
    id: 'p065', name: 'Raw Fynbos Honey', brand: 'Fynbos & Co.', category: 'breakfast', subcategory: 'Spreads',
    image: photo('fynbos-honey'), price: 119.99, originalPrice: null, weight: '500g', stock: 19, featured: true,
    rating: 4.9, reviews: 156, tags: ['local'],
    description: 'Unpasteurised honey from bees foraging on Western Cape fynbos. Floral, rich and complex.',
  },
  {
    id: 'p066', name: 'Gentle Baby Bath & Lotion Set', brand: 'Fennel Baby', category: 'baby', subcategory: 'Bath & Care',
    image: img('baby-care-set'), price: 159.99, originalPrice: 189.99, weight: '5 piece', stock: 22, featured: true,
    rating: 4.8, reviews: 143, tags: [],
    description: 'Tear-free wash, shampoo, lotion, powder and oil, all fragrance-light and dermatologically tested.',
  },
  {
    id: 'p067', name: 'Organic Cotton Baby Vests', brand: 'Fennel Baby', category: 'baby', subcategory: 'Clothing',
    image: photo('baby-vests'), price: 129.99, originalPrice: null, weight: '3 pack', stock: 30, featured: false,
    rating: 4.7, reviews: 88, tags: ['organic'],
    description: 'Soft, breathable organic cotton vests with envelope necks and easy poppers. Sizes 0–3 months.',
  },
  {
    id: 'p068', name: 'Hooded Bamboo Baby Towel', brand: 'Fennel Baby', category: 'baby', subcategory: 'Bath & Care',
    image: photo('baby-towel'), price: 199.99, originalPrice: 239.99, weight: '75 x 75cm', stock: 14, featured: false,
    rating: 4.9, reviews: 61, tags: [],
    description: 'Ultra-soft, absorbent bamboo towelling with a cosy hood for after-bath snuggles.',
  },
  {
    id: 'p069', name: 'Muslin Swaddle Blankets', brand: 'Fennel Baby', category: 'baby', subcategory: 'Sleep & Swaddles',
    image: photo('muslin-swaddle'), price: 179.99, originalPrice: null, weight: '2 pack', stock: 0, featured: false,
    rating: 4.8, reviews: 52, tags: ['organic'],
    description: 'Light, breathable muslin that gets softer with every wash. Swaddle, feed, shade or snuggle.',
  },
  {
    id: 'p070', name: 'Multi-surface Cleaning Spray', brand: 'Fennel Home', category: 'household', subcategory: 'Cleaning',
    image: photo('surface-spray'), price: 34.99, originalPrice: 39.99, weight: '750ml', stock: 80, featured: false,
    rating: 4.5, reviews: 117, tags: [],
    description: 'Cuts through grease and grime on counters, tiles and glass. Fresh lemon scent, plant-based formula.',
  },
  {
    id: 'p071', name: 'Soft 2-ply Toilet Paper', brand: 'Fennel Home', category: 'household', subcategory: 'Paper & Tissue',
    image: photo('toilet-paper'), price: 89.99, originalPrice: 104.99, weight: '18 rolls', stock: 65, featured: true,
    rating: 4.6, reviews: 486, tags: [],
    description: 'Soft, strong 2-ply rolls made from responsibly sourced paper.',
  },
  {
    id: 'p072', name: 'Bio Laundry Capsules', brand: 'Fennel Home', category: 'household', subcategory: 'Laundry',
    image: photo('laundry-capsules'), price: 149.99, originalPrice: null, weight: '30 pack', stock: 40, featured: false,
    rating: 4.7, reviews: 203, tags: [],
    description: 'Three-in-one capsules that clean, brighten and soften, even at 30°C.',
  },
  {
    id: 'p073', name: 'Antibacterial Surface Wipes', brand: 'Fennel Home', category: 'household', subcategory: 'Cleaning',
    image: photo('surface-wipes'), price: 39.99, originalPrice: null, weight: '80 wipes', stock: 70, featured: false,
    rating: 4.4, reviews: 95, tags: [],
    description: 'Kills 99.9% of germs on kitchen and bathroom surfaces. Resealable pack.',
  },
  {
    id: 'p074', name: 'Botanical Shampoo & Conditioner', brand: 'Fennel Botanics', category: 'health-beauty', subcategory: 'Hair Care',
    image: photo('botanical-shampoo'), price: 169.99, originalPrice: 199.99, weight: '2 x 300ml', stock: 26, featured: true,
    rating: 4.6, reviews: 132, tags: [],
    description: 'Sulphate-free duo with rooibos and marula oil for soft, shiny hair.',
  },
  {
    id: 'p075', name: 'Hydrating Face Serum', brand: 'Fennel Botanics', category: 'health-beauty', subcategory: 'Skincare',
    image: photo('face-serum'), price: 229.99, originalPrice: null, weight: '30ml', stock: 18, featured: false,
    rating: 4.7, reviews: 87, tags: [],
    description: 'Hyaluronic acid and niacinamide for plump, dewy skin. Use morning and night.',
  },
  {
    id: 'p076', name: 'Cold-pressed Rosehip Oil', brand: 'Fennel Botanics', category: 'health-beauty', subcategory: 'Skincare',
    image: photo('rosehip-oil'), price: 189.99, originalPrice: 219.99, weight: '30ml', stock: 21, featured: false,
    rating: 4.8, reviews: 104, tags: ['organic'],
    description: 'Pure organic rosehip oil to nourish and even out skin tone.',
  },
  {
    id: 'p077', name: 'Bamboo Toothbrushes', brand: 'Fennel Botanics', category: 'health-beauty', subcategory: 'Oral Care',
    image: photo('bamboo-toothbrushes'), price: 79.99, originalPrice: null, weight: '4 pack', stock: 48, featured: false,
    rating: 4.5, reviews: 69, tags: [],
    description: 'Biodegradable bamboo handles with soft, charcoal-infused bristles.',
  },
  {
    id: 'p078', name: 'Daily Moisturising Face Cream', brand: 'Fennel Botanics', category: 'health-beauty', subcategory: 'Skincare',
    image: photo('face-cream'), price: 159.99, originalPrice: null, weight: '50ml', stock: 33, featured: false,
    rating: 4.6, reviews: 91, tags: [],
    description: 'A light, fast-absorbing cream with shea butter and vitamin E for all-day hydration.',
  },
]

export const LOW_STOCK = 8

export function getAvailability(product) {
  if (product.stock <= 0) return 'out-of-stock'
  if (product.stock <= LOW_STOCK) return 'low-stock'
  return 'in-stock'
}

export const getProduct = (id) => products.find((p) => p.id === id)
export const getProductsByCategory = (slug) => products.filter((p) => p.category === slug)
export const getDeals = () => products.filter((p) => p.originalPrice && p.originalPrice > p.price)
export const getFeatured = () => products.filter((p) => p.featured)

/** Photos fill the tile; transparent packshots float on the aisle colour. */
export const isPhoto = (product) => product.image.endsWith('.jpg')
