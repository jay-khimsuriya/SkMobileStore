export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  slug: string;
  image: string;
  gallery?: string[];
  price: number;
  mrp: number;
  discount: number;
  rating?: number;
  ratingCount?: number;
  specs: {
    ram?: string;
    storage?: string;
    color?: string;
    camera?: string;
    display?: string;
    battery?: string;
    processor?: string;
  };
  inStock: boolean;
  isFeatured?: boolean;
}

export interface CategoryItem {
  id: string;
  title: string;
  slug: string;
  image?: string;
  subcategories?: { title: string; slug: string }[];
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  timing: string;
  isExpressDelivery: boolean;
}

export const NAVIGATION_CATEGORIES: CategoryItem[] = [
  {
    id: "smart-mobile",
    title: "Smart Mobile",
    slug: "smart-mobile",
    subcategories: [
      { title: "Apple", slug: "apple" },
      { title: "Samsung", slug: "samsung" },
      { title: "OnePlus", slug: "oneplus" },
      { title: "Vivo", slug: "vivo" },
      { title: "Oppo", slug: "oppo" },
      { title: "Realme", slug: "realme" },
      { title: "Motorola", slug: "motorola" },
      { title: "Xiaomi / Redmi", slug: "mi" },
      { title: "Nothing", slug: "nothing" },
      { title: "Infinix", slug: "infinix" },
      { title: "Tecno", slug: "tecno" },
      { title: "Google", slug: "google" },
    ],
  },
  {
    id: "ipad-tablets-laptops",
    title: "Ipad, Tablets & Laptops",
    slug: "ipad-tablets-and-laptops",
    subcategories: [
      { title: "Apple iPad", slug: "apple-ipad" },
      { title: "Samsung Galaxy Tabs", slug: "samsung-tabs" },
      { title: "Lenovo Tablets", slug: "lenovo-tabs" },
      { title: "Laptops", slug: "laptops" },
    ],
  },
  {
    id: "accessories",
    title: "Accessories",
    slug: "accessories",
    subcategories: [
      { title: "Airpods & Earbuds", slug: "airpods-or-buds" },
      { title: "Bluetooth Neckbands", slug: "bluetooth-neckband" },
      { title: "Car Accessories", slug: "car-accessories" },
      { title: "Chargers & Cables", slug: "chargers-or-cables" },
      { title: "Headphones & Handsfree", slug: "headphones-or-handsfree" },
      { title: "Powerbanks", slug: "powerbank" },
    ],
  },
  {
    id: "smart-tv-audio",
    title: "Smart Tv & Audio",
    slug: "smart-tv-and-audio",
    subcategories: [
      { title: "Smart TVs", slug: "smart-tv" },
      { title: "Bluetooth Speakers", slug: "bluetooth-speaker" },
      { title: "Soundbars", slug: "soundbars" },
    ],
  },
  {
    id: "smart-wearables",
    title: "Smart Wearables",
    slug: "smart-wearables",
    subcategories: [
      { title: "Smartwatches", slug: "smartwatches" },
      { title: "Fitness Trackers", slug: "fitness-trackers" },
      { title: "Watch Straps", slug: "watch-straps" },
    ],
  },
  {
    id: "small-home-appliance",
    title: "Small Home Appliance",
    slug: "small-home-appliance",
    subcategories: [
      { title: "Irons & Steamers", slug: "irons" },
      { title: "Vacuum Cleaners", slug: "vacuum" },
    ],
  },
  {
    id: "keypad-phones",
    title: "Keypad Phones",
    slug: "keypad-phones",
    subcategories: [
      { title: "Nokia Feature Phones", slug: "nokia" },
      { title: "Itel Keypad", slug: "itel" },
      { title: "Lava Feature Phones", slug: "lava" },
    ],
  },
  {
    id: "kitchen-appliances",
    title: "Kitchen Appliances",
    slug: "kitchen-appliances",
  },
  {
    id: "projector",
    title: "Projector",
    slug: "projector",
  },
  {
    id: "personal-care",
    title: "Personal Care Appliances",
    slug: "personal-care-appliances",
  },
  {
    id: "computer-accessories",
    title: "Computer Accessories",
    slug: "computer-accessories",
  },
];

export const BRAND_LOGOS = [
  { name: "Motorola", slug: "motorola", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/Motorola-image-1778241460412.webp" },
  { name: "Redmi", slug: "redmi", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/Redmi-image-1778241528177.webp" },
  { name: "Vivo", slug: "vivo", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/vivo-image-1778242173170.webp" },
  { name: "Apple", slug: "apple", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/Apple-image-1778241508114.webp" },
  { name: "Google", slug: "google", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/Google-image-1778241309763.webp" },
  { name: "OnePlus", slug: "oneplus", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/Oneplus-image-1778241561154.webp" },
  { name: "Oppo", slug: "oppo", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/Oppo-image-1778241580077.webp" },
  { name: "Samsung", slug: "samsung", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/Samsung-image-1778241339058.webp" },
  { name: "Realme", slug: "realme", image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/brand/realme-image-1778241544000.webp" },
];

export const PRODUCTS_CATALOG: Product[] = [
  // OnePlus Shelf
  {
    id: "p1",
    name: "ONEPLUS 15 5G 12/256GB MOBILE PHONE INFINITE BLACK",
    brand: "OnePlus",
    category: "smart-mobile",
    slug: "oneplus-15-5g-12256gb-mobile-phone-infinite-black",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6921815630517_1.webp",
    price: 85999,
    mrp: 89999,
    discount: 4,
    rating: 4.8,
    ratingCount: 124,
    specs: { ram: "12 GB", storage: "256 GB", color: "Infinite Black", processor: "Snapdragon 8 Elite", camera: "50MP Triple OIS" },
    inStock: true,
    isFeatured: true,
  },
  {
    id: "p2",
    name: "OnePlus 13 5G (Midnight Ocean, 12 GB + 256 GB)",
    brand: "OnePlus",
    category: "smart-mobile",
    slug: "oneplus-13-5g-midnight-ocean-12-gb-+-256-gb",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6921815628255_0.jpg",
    price: 69999,
    mrp: 74999,
    discount: 7,
    rating: 4.7,
    ratingCount: 89,
    specs: { ram: "12 GB", storage: "256 GB", color: "Midnight Ocean", processor: "Snapdragon 8 Gen 3", camera: "50MP Hasselblad" },
    inStock: true,
  },
  {
    id: "p3",
    name: "OnePlus 13 5G (Arctic Dawn, 12 GB + 256 GB)",
    brand: "OnePlus",
    category: "smart-mobile",
    slug: "oneplus-13-5g-arctic-dawn-12-gb-+-256-gb",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6921815628279_0.jpg",
    price: 69999,
    mrp: 74999,
    discount: 7,
    rating: 4.9,
    ratingCount: 110,
    specs: { ram: "12 GB", storage: "256 GB", color: "Arctic Dawn", processor: "Snapdragon 8 Gen 3", camera: "50MP Hasselblad" },
    inStock: true,
  },
  {
    id: "p4",
    name: "OnePlus Nord 4 5G (Mercurial Silver, 8 GB + 128 GB)",
    brand: "OnePlus",
    category: "smart-mobile",
    slug: "oneplus-nord-4-5g-mercurial-silver-8-gb-128-gb",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6921815630517_1.webp",
    price: 29999,
    mrp: 32999,
    discount: 9,
    rating: 4.6,
    ratingCount: 340,
    specs: { ram: "8 GB", storage: "128 GB", color: "Mercurial Silver", processor: "Snapdragon 7+ Gen 3", camera: "50MP Sony LYT" },
    inStock: true,
  },

  // Redmi Shelf
  {
    id: "p5",
    name: "REDMI A7 Pro 4G (Black, 64 GB) (4 GB RAM)",
    brand: "Redmi",
    category: "smart-mobile",
    slug: "redmi-a7-pro-4g-black-64-gb-4-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/8904523800906_1-thumbnail_v1785417460894.webp",
    price: 6999,
    mrp: 13499,
    discount: 48,
    rating: 4.3,
    ratingCount: 210,
    specs: { ram: "4 GB", storage: "64 GB", color: "Black", battery: "5000mAh", display: "6.71 inch HD+" },
    inStock: true,
  },
  {
    id: "p6",
    name: "REDMI 15A 5G (Amaze Purple, 128 GB) (6 GB RAM)",
    brand: "Redmi",
    category: "smart-mobile",
    slug: "redmi-15a-5g-amaze-purple-128-gb-6-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/8904523801217_1-thumbnail_v1785397676264.webp",
    price: 11499,
    mrp: 15999,
    discount: 28,
    rating: 4.4,
    ratingCount: 180,
    specs: { ram: "6 GB", storage: "128 GB", color: "Amaze Purple", battery: "5000mAh", display: "6.79 inch 120Hz" },
    inStock: true,
  },
  {
    id: "p7",
    name: "REDMI Note 15 5G (Glacier Blue, 8GB RAM, 256GB Storage)",
    brand: "Redmi",
    category: "smart-mobile",
    slug: "redmi-note-15-5g-glacier-blue-8gb-ram-256gb-storage",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/8904523800104_1.webp",
    price: 17999,
    mrp: 23999,
    discount: 25,
    rating: 4.5,
    ratingCount: 312,
    specs: { ram: "8 GB", storage: "256 GB", color: "Glacier Blue", camera: "108MP 3X Zoom", display: "120Hz AMOLED" },
    inStock: true,
  },
  {
    id: "p8",
    name: "Xiaomi 14 Ultra 5G (Black, 16GB + 512GB)",
    brand: "Xiaomi",
    category: "smart-mobile",
    slug: "xiaomi-14-ultra-5g-black-16gb-512gb",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/8904523800906_1-thumbnail_v1785417460894.webp",
    price: 99999,
    mrp: 119999,
    discount: 16,
    rating: 4.9,
    ratingCount: 55,
    specs: { ram: "16 GB", storage: "512 GB", color: "Black", camera: "Leica Quad 50MP", processor: "Snapdragon 8 Gen 3" },
    inStock: true,
  },

  // Motorola Shelf
  {
    id: "p9",
    name: "MOTOROLA G06 Power (PANTONE Tendril, 64 GB) (4 GB RAM)",
    brand: "Motorola",
    category: "smart-mobile",
    slug: "motorola-g06-power-pantone-tendril-64-gb-4-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/MOTOMB0387_1-thumbnail_v1783080085163.webp",
    price: 7999,
    mrp: 9999,
    discount: 20,
    rating: 4.2,
    ratingCount: 94,
    specs: { ram: "4 GB", storage: "64 GB", color: "PANTONE Tendril", battery: "6000mAh", display: "90Hz IPS" },
    inStock: true,
  },
  {
    id: "p10",
    name: "MOTOROLA G06 Power (PANTONE Tapestry, 64 GB) (4 GB RAM)",
    brand: "Motorola",
    category: "smart-mobile",
    slug: "motorola-g06-power-pantone-tapestry-64-gb-4-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/MOTOMB0388_1-thumbnail_v1783080061103.webp",
    price: 7999,
    mrp: 9999,
    discount: 20,
    rating: 4.3,
    ratingCount: 78,
    specs: { ram: "4 GB", storage: "64 GB", color: "PANTONE Tapestry", battery: "6000mAh", display: "90Hz IPS" },
    inStock: true,
  },
  {
    id: "p11",
    name: "Moto Edge 50 5G (Peach Fuzz, 8GB + 256 GB)",
    brand: "Motorola",
    category: "smart-mobile",
    slug: "moto-edge-50-5g-peach-fuzz-8gb-+-256-gb",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/MOTO%2050%20PEACH%20FUZZ_0.jpg",
    price: 25999,
    mrp: 32999,
    discount: 21,
    rating: 4.7,
    ratingCount: 165,
    specs: { ram: "8 GB", storage: "256 GB", color: "Peach Fuzz", camera: "Sony Lytia 700C", display: "1.5K 120Hz pOLED" },
    inStock: true,
  },
  {
    id: "p12",
    name: "Moto G85 5G (Cobalt Blue, 12GB + 256GB)",
    brand: "Motorola",
    category: "smart-mobile",
    slug: "moto-g85-5g-cobalt-blue-12gb-256gb",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/MOTOMB0387_1-thumbnail_v1783080085163.webp",
    price: 18999,
    mrp: 22999,
    discount: 17,
    rating: 4.5,
    ratingCount: 220,
    specs: { ram: "12 GB", storage: "256 GB", color: "Cobalt Blue", display: "3D Curved 120Hz pOLED" },
    inStock: true,
  },

  // Tecno / Realme Shelf
  {
    id: "p13",
    name: "Realme 16 Pro 5G (Master Gold, 256 GB) (8 GB RAM)",
    brand: "Realme",
    category: "smart-mobile",
    slug: "realme-16-pro-5g-master-gold-256-gb-8-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6941764485228_2.webp",
    price: 26999,
    mrp: 31999,
    discount: 15,
    rating: 4.6,
    ratingCount: 198,
    specs: { ram: "8 GB", storage: "256 GB", color: "Master Gold", camera: "200MP OIS", battery: "5200mAh" },
    inStock: true,
    isFeatured: true,
  },
  {
    id: "p14",
    name: "Tecno Spark 50 5G (Ink Black, 128 GB) (4 GB RAM)",
    brand: "Tecno",
    category: "smart-mobile",
    slug: "tecno-spark-50-5g-ink-black-128-gb-4-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/4894947118531_1-thumbnail_v1782975221734.webp",
    price: 9999,
    mrp: 13999,
    discount: 28,
    rating: 4.1,
    ratingCount: 65,
    specs: { ram: "4 GB", storage: "128 GB", color: "Ink Black", display: "120Hz IPS", battery: "5000mAh" },
    inStock: true,
  },
  {
    id: "p15",
    name: "Tecno Pova 8 5G (Terminal Green, 128 GB) (6 GB RAM)",
    brand: "Tecno",
    category: "smart-mobile",
    slug: "tecno-pova-8-5g-terminal-green-128-gb-6-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/4894947132346_1-thumbnail_v1782814455152.webp",
    price: 13999,
    mrp: 18999,
    discount: 26,
    rating: 4.4,
    ratingCount: 112,
    specs: { ram: "6 GB", storage: "128 GB", color: "Terminal Green", battery: "6000mAh 70W", display: "120Hz AMOLED" },
    inStock: true,
  },
  {
    id: "p16",
    name: "Tecno Spark Go 3 (Galaxy Blue, 64 GB) (4 GB RAM)",
    brand: "Tecno",
    category: "smart-mobile",
    slug: "tecno-spark-go-3-galaxy-blue-64-gb-4-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/4894947105265_1-thumbnail_v1783046297835.webp",
    price: 6499,
    mrp: 8999,
    discount: 27,
    rating: 4.0,
    ratingCount: 45,
    specs: { ram: "4 GB", storage: "64 GB", color: "Galaxy Blue", battery: "5000mAh" },
    inStock: true,
  },

  // Infinix Shelf
  {
    id: "p17",
    name: "Infinix SMART 20 (Shadow Black, 128 GB) (4 GB RAM)",
    brand: "Infinix",
    category: "smart-mobile",
    slug: "infinix-smart-20-shadow-black-128-gb-4-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/4894947116537_1-thumbnail_v1782818244094.webp",
    price: 7499,
    mrp: 11499,
    discount: 34,
    rating: 4.1,
    ratingCount: 88,
    specs: { ram: "4 GB", storage: "128 GB", color: "Shadow Black", battery: "5000mAh", display: "90Hz" },
    inStock: true,
  },
  {
    id: "p18",
    name: "Infinix NOTE 60 Pro (Mocha Brown, 128 GB) (8 GB RAM)",
    brand: "Infinix",
    category: "smart-mobile",
    slug: "infinix-note-60-pro-mocha-brown-128-gb-8-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/4894947116599_1-thumbnail_v1782818110437.webp",
    price: 19999,
    mrp: 24999,
    discount: 20,
    rating: 4.5,
    ratingCount: 140,
    specs: { ram: "8 GB", storage: "128 GB", color: "Mocha Brown", camera: "108MP OIS", display: "120Hz 3D Curved AMOLED" },
    inStock: true,
  },
  {
    id: "p19",
    name: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 12GB + 256GB)",
    brand: "Samsung",
    category: "smart-mobile",
    slug: "samsung-galaxy-s24-ultra-5g-titanium-gray-12gb-256gb",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6921815630517_1.webp",
    price: 119999,
    mrp: 134999,
    discount: 11,
    rating: 4.9,
    ratingCount: 520,
    specs: { ram: "12 GB", storage: "256 GB", color: "Titanium Gray", camera: "200MP Quad Telephoto", processor: "Snapdragon 8 Gen 3 for Galaxy" },
    inStock: true,
    isFeatured: true,
  },

  // Vivo Shelf
  {
    id: "p20",
    name: "Vivo Y21 5G (Midnight Blue, 128 GB) (6 GB RAM)",
    brand: "Vivo",
    category: "smart-mobile",
    slug: "vivo-y21-5g-midnight-blue-128-gb-6-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/Y21%205G%202_1-thumbnail_v1779971900258.webp",
    price: 13999,
    mrp: 17999,
    discount: 22,
    rating: 4.4,
    ratingCount: 160,
    specs: { ram: "6 GB", storage: "128 GB", color: "Midnight Blue", camera: "50MP Dual", battery: "5000mAh" },
    inStock: true,
  },
  {
    id: "p21",
    name: "Vivo Y21 5G (Champagne Gold, 128 GB) (6 GB RAM)",
    brand: "Vivo",
    category: "smart-mobile",
    slug: "vivo-y21-5g-champagne-gold-128-gb-6-gb-ram",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/Y21%205G%201_1-thumbnail_v1779971846324.webp",
    price: 13999,
    mrp: 17999,
    discount: 22,
    rating: 4.4,
    ratingCount: 145,
    specs: { ram: "6 GB", storage: "128 GB", color: "Champagne Gold", camera: "50MP Dual", battery: "5000mAh" },
    inStock: true,
  },
  {
    id: "p22",
    name: "Vivo V40 Pro 5G (Ganges Blue, 12GB + 512GB)",
    brand: "Vivo",
    category: "smart-mobile",
    slug: "vivo-v40-pro-5g-ganges-blue-12gb-512gb",
    image: "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6932204523570_1-thumbnail_v1779971188972.webp",
    price: 55999,
    mrp: 60999,
    discount: 8,
    rating: 4.8,
    ratingCount: 290,
    specs: { ram: "12 GB", storage: "512 GB", color: "Ganges Blue", camera: "ZEISS 50MP Multi-Focal", battery: "5500mAh 80W" },
    inStock: true,
    isFeatured: true,
  },
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "s1",
    name: "Poojara Telecom Corporate & Mega Store",
    city: "Rajkot",
    address: "Poojara Heights, 150 Feet Ring Road, Near Indira Circle, Rajkot, Gujarat 360005",
    phone: "+91 99099 12345",
    timing: "10:00 AM - 9:30 PM (All 7 Days)",
    isExpressDelivery: true,
  },
  {
    id: "s2",
    name: "Poojara Telecom CG Road Flagship",
    city: "Ahmedabad",
    address: "Shop 1-4, Ground Floor, Supermall, Near Municipal Market, CG Road, Ahmedabad 380009",
    phone: "+91 99099 23456",
    timing: "10:30 AM - 9:30 PM (All 7 Days)",
    isExpressDelivery: true,
  },
  {
    id: "s3",
    name: "Poojara Telecom Ghod Dod Road",
    city: "Surat",
    address: "Near Kakadiya Complex, Ghod Dod Road, Athwa, Surat, Gujarat 395007",
    phone: "+91 99099 34567",
    timing: "10:00 AM - 9:00 PM (All 7 Days)",
    isExpressDelivery: true,
  },
  {
    id: "s4",
    name: "Poojara Telecom Alkapuri Store",
    city: "Vadodara",
    address: "Opp. Circuit House, Alkapuri, Vadodara, Gujarat 390007",
    phone: "+91 99099 45678",
    timing: "10:00 AM - 9:00 PM (All 7 Days)",
    isExpressDelivery: true,
  },
  {
    id: "s5",
    name: "Poojara Telecom Waghawadi Road",
    city: "Bhavnagar",
    address: "Plot 12, Near Takhteshwar Temple, Waghawadi Road, Bhavnagar 364002",
    phone: "+91 99099 56789",
    timing: "10:00 AM - 9:00 PM (All 7 Days)",
    isExpressDelivery: true,
  },
];
