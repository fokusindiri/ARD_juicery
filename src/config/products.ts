import { ProductCategory, ProductItem } from "@/types/store";

/**
 * Katalog produk ARD Juicery.
 * - 6 produk unggulan ditampilkan pertama (featured).
 * - Produk tambahan ditampilkan saat "Menu Selengkapnya" dibuka.
 */

type ProductSeed = {
  name: string;
  price: number;
  image: string;
  category: ProductCategory;
  description: string;
  featured?: boolean;
};

const FEATURED_PRODUCTS: ProductSeed[] = [
  {
    name: "Golden Blush 250ml",
    price: 30000,
    image: "/images/golden-blush-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Minuman sehat berbahan alami, segar dan siap dinikmati.",
    featured: true,
  },
  {
    name: "Unicorn Mylk 250ml",
    price: 35000,
    image: "/images/unicorn-milk-250ml.jpg",
    category: "Plant Based Milk",
    description: "Plant based milk creamy dengan bahan alami pilihan.",
    featured: true,
  },
  {
    name: "NEW! Hemoglobeet Cold Pressed Juice 250ml",
    price: 32000,
    image: "/images/hemoglobeet-cold-pressed-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Cold pressed juice segar dari bahan alami tanpa tambahan gula.",
    featured: true,
  },
  {
    name: "Alchemy Green Cold Pressed Juice 250ml",
    price: 30000,
    image: "/images/alchemy-green-cold-pressed-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Perpaduan hijau segar yang menyehatkan dan menyegarkan.",
    featured: true,
  },
  {
    name: "Beeter Sweet Cold Pressed Juice 250ml",
    price: 30000,
    image: "/images/beeter-sweet-pressed-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Cold pressed juice dengan rasa manis alami dari bahan pilihan.",
    featured: true,
  },
  {
    name: "Purpura Drank Cold Pressed Juice 250ml",
    price: 35000,
    image: "/images/purpura-drank-cold-presed-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Cold pressed juice bernuansa ungu segar dari bahan alami.",
    featured: true,
  },
];

const MORE_PRODUCTS: ProductSeed[] = [
  {
    name: "Unicorn Mylk 1L",
    price: 120000,
    image: "/images/unicorn-milk-1L.jpg",
    category: "Plant Based Milk",
    description:
      "Almond Mylk / Susu Almond kami menggunakan bahan kacang almond, murni tanpa tambahan gula buatan atau susu krimer. Hanya dengan kurma dan himalaya salt, menghasilkan rasa susu yang natural dan creamy, bebas dari rasa langu. Ditambahkan dengan bubuk spirulina biru organik yang kaya akan antioksidan dan protein. InsyaAllah.",
  },
  {
    name: "Almond Mylk Sweet 1L",
    price: 110000,
    image: "/images/almond-milk-1L.jpg",
    category: "Plant Based Milk",
    description:
      "Almond Mylk / Susu Almond kami menggunakan bahan kacang almond, murni tanpa tambahan gula buatan atau susu krimer. Hanya dengan kurma dan himalaya salt, menghasilkan rasa susu yang natural dan creamy, bebas dari rasa langu. InsyaAllah.",
  },
  {
    name: "Cashew Mylk (All Variants) 250ml",
    price: 35000,
    image: "/images/cashew-milk-250ml.jpg",
    category: "Plant Based Milk",
    description:
      "Etalase pemesanan cashew mylk variants. Dengan pilihan add ons: pure uji matcha 100%, pure dark cacao, 100% arabican coffee, Strawberry, ASI BOOSTER (Daun katuk powder + chia seeds), Mocha (arabican coffee + dark cacao powder), charcoal (vegan dan halal).",
  },
  {
    name: "Cashew Mylk (Sweet / Unsweetened) 250ml",
    price: 30000,
    image: "/images/cashew-milk-sweet-unsweetened-250ml.jpg",
    category: "Plant Based Milk",
    description:
      "Menggunakan 100% kacang mete lokal yang menghasilkan rasa yang gurih dan nutty. Tekstur kental dan creamy. Kacang mede lokal pilihan, air terfilterisasi, garam himalayan, kurma.",
  },
  {
    name: "Almond mylk (All Variants) 250ml",
    price: 35000,
    image: "/images/almond-milk-all variants-250ml.jpg",
    category: "Plant Based Milk",
    description:
      "Etalase pemesanan almond mylk variants. Dengan pilihan add ons: pure uji matcha 100%, pure dark cacao, 100% arabican coffee, Strawberry, ASI BOOSTER (Daun katuk powder + chia seeds), Mocha (arabican coffee + dark cacao powder), charcoal (vegan dan halal).",
  },
  {
    name: "Paket Detox Ultimate Rainbow 8 ranger 250ml",
    price: 240000,
    image: "/images/paket-detox-ultimate-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Paket Detox Ultimate Rainbow 8 Botol @250ml ARD Juicery. Included: Pina La Vida (Nanas, Wortel, Apel, Timun), Alchemy Green (Kale, Horenzo, Baby Bok Choy, Apel, Timun, Nanas), Beeter Sweet (Wortel, Beetroot, Apel, Nanas, Timun), Green Romance (Celery Stick, Romaine, Baby Bokchoy, Timun, Nanas, Lemon), Orange Punch (Sunkist Orange, Apple, Ginger, Lemongrass, Lemon) // PREMIUM SERIES, Purpura Drank (Purple Cabbage, Red Grapes, Sunkist Orange, Sweet Pear) // PREMIUM SERIES, Golden Blush (Sunkist Orange, Pear, Carrots, Apple), Unicorn Mylk (Raw Almond, Filtered Water, Dates, Himalayan Salt, Organic Blue Spirulina Powder).",
  },
  {
    name: "Paket Detox Intermediate #EnamRanger 250ml",
    price: 175000,
    image: "/images/paket-detox-inter-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Paket Detox Intermediate #EnamRanger 250ml. Terdiri dari: Pina La Vida, Beeter Sweet, Alchemy Green, Green Romance, Orange Punch (new), Purpura Drank (new). Cocok untuk sahabat ARD yang ingin diet, detox pencernaan, lose weight, healthy lifestyle, athlete, and workout junkies.",
  },
  {
    name: "Almond Mylk Unsweetened 1L",
    price: 110000,
    image: "/images/almond-milk-unsweeted-1L.jpg",
    category: "Plant Based Milk",
    description:
      "Almond Mylk / Susu Almond kami menggunakan bahan kacang almond, murni tanpa tambahan gula buatan atau susu krimer. Hanya dengan himalaya salt, menghasilkan rasa susu yang natural dan raw taste, bebas dari rasa langu dan apek. InsyaAllah.",
  },
  {
    name: "Alchemy Green 1 Liter",
    price: 110000,
    image: "/images/alchemy-green-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Bigger Size varian Alchemy Green.",
  },
  {
    name: "Pina La Vida 1 Liter",
    price: 110000,
    image: "/images/pinalavida-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Bigger Size varian Pina La Vida.",
  },
  {
    name: "Beeter Sweet 1 Liter",
    price: 110000,
    image: "/images/beeter-sweet-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Bigger size varian Beeter Sweet.",
  },
  {
    name: "Pina La Vida Cold Pressed Juice 250ml",
    price: 30000,
    image: "/images/pina-lavida-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Pina La Vida. Cold Pressed Juice by ARD Juicery. 100% Fresh and Organic. Carrots, Apples, Pineapples, Cucumber.",
  },
  {
    name: "Almond Mylk Sweet 250ml",
    price: 30000,
    image: "/images/almond-milk-250ml.jpg",
    category: "Plant Based Milk",
    description:
      "Almond Mylk / Susu Almond kami menggunakan bahan kacang almond, murni tanpa tambahan gula buatan atau susu krimer. Hanya dengan kurma dan himalaya salt, menghasilkan rasa susu yang natural dan creamy, bebas dari rasa langu. InsyaAllah.",
  },
  {
    name: "Almond Mylk Unsweetened 250ml",
    price: 30000,
    image: "/images/almond-unsweeted-250ml.jpg",
    category: "Plant Based Milk",
    description:
      "Almond Mylk / Susu Almond kami menggunakan bahan kacang almond, murni tanpa tambahan gula buatan atau susu krimer. Hanya dengan himalaya salt, menghasilkan rasa susu yang natural dan raw taste, bebas dari rasa langu dan bau apek. InsyaAllah.",
  },
  {
    name: "1L Hemoglobeet",
    price: 120000,
    image: "/images/hemoglobeet-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Dengan kandungan beetroot 4x lebih banyak dibandingkan varian BEETER SWEET. Diformulasikan untuk menaikkan hemoglobin dalam darah yang baik untuk produksi sel darah merah. Sangat cocok untuk yang sedang sakit anemia (kurang darah) dan perlu menaikkan darah secara cepat dan alami. Cocok untuk ibu hamil, ibu menyusui, penderita anemia, serta untuk zat besi tambahan untuk anak-anak. 100% Natural Cold Pressed Juice. Ingredients: Beetroots (4x lebih banyak dari beeter sweet), carrots, pears, sunkist oranges.",
  },
  {
    name: "1L Green Tonic",
    price: 110000,
    image: "/images/green-tonic-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Celery dan Pear perpaduan yang baik untuk menghidrasi tubuh dan kulit. Kaya akan magnesium yang terkenal sebagai \"anti stress\". Antiinflamasi terbaik untuk tubuh mu. Cocok untuk acne fighter dan masalah kulit lainnya. 100% Natural and Fresh Cold Pressed Juice with Premium Ingredients. Ingredients: Celery Sticks, Pears, Lemon, Cucumbers.",
  },
  {
    name: "1L Tom & Jer",
    price: 110000,
    image: "/images/tom-jer-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Tomat dan Jeruk, perpaduan yang thick dimulut. Tomat adalah buah yang paling sehat dengan kandungan likopen (zat merah pada buah) yang baik untuk kesehatan mata, kulit, jantung, dan pencernaan. Diformulasikan aman untuk lambung, cocok untuk penderita gerd, ibu hamil dan ibu menyusui. 100% Natural and Fresh Cold Pressed Juice with Premium Ingredients. Ingredients: Tomatoes, Sunkists Oranges, Pears.",
  },
  {
    name: "NEW! Green Tonic Cold Pressed Juice 250ml",
    price: 30000,
    image: "/images/green-tonic-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Celery dan Pear perpaduan yang baik untuk menghidrasi tubuh dan kulit. Kaya akan magnesium yang terkenal sebagai \"anti stress\". Antiinflamasi terbaik untuk tubuh mu. Cocok untuk acne fighter dan masalah kulit lainnya. 100% Natural and Fresh Cold Pressed Juice with Premium Ingredients. Ingredients: Celery Sticks, Pears, Lemon, Cucumbers.",
  },
  {
    name: "NEW! Tom & Jer Cold Pressed Juice 250ml",
    price: 30000,
    image: "/images/tom-jer-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Tomat dan Jeruk, perpaduan yang thick dimulut. Tomat adalah buah yang paling sehat dengan kandungan likopen (zat merah pada buah) yang baik untuk kesehatan mata, kulit, jantung, dan pencernaan. Diformulasikan aman untuk lambung, cocok untuk penderita gerd, ibu hamil dan ibu menyusui. 100% Natural and Fresh Cold Pressed Juice with Premium Ingredients.",
  },
  {
    name: "Green Romance Cold Pressed Juice 250ml",
    price: 30000,
    image: "/images/green-romance-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Green Romance. Seasonal Cold Pressed Juice by ARD Juicery. 100% Fresh and Organic. Celery Stick, Green Apple, Baby Bok Choy, Cucumber, Romaine.",
  },
  {
    name: "Orange Punch Cold Pressed Juice 250ml",
    price: 30000,
    image: "/images/orange-punch-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Orange Punch. New Varian Cold Pressed Juice by ARD Juicery. 100% Fresh and Organic. Orange Sunkist, Apple, Ginger, Lemon Grass, Lemon.",
  },
  {
    name: "Paket Detox Basic #EmpatRanger 250ml",
    price: 110000,
    image: "/images/paket-detox4-250ml.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Paket Detox Basic #EmpatRanger 250ml. Terdiri dari: Pina La Vida, Beeter Sweet, Alchemy Green, Green Romance.",
  },
  {
    name: "Golden Blush Bigger Size 1L",
    price: 110000,
    image: "/images/golden-blush-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description:
      "Bigger size of Golden Blush. Ingredients: Sunkist orange, Apples, Carrots, Pears.",
  },
  {
    name: "Purpura Drank 1 Liter",
    price: 125000,
    image: "/images/purpura-drank-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Bigger Size varian Purpura Drank.",
  },
  {
    name: "Green Romance 1 liter",
    price: 110000,
    image: "/images/green-romance-1L.jpg",
    category: "100% Natural Cold Pressed Juice",
    description: "Bigger size varian Green Romance.",
  },
];

const ALL_PRODUCTS: ProductSeed[] = [...FEATURED_PRODUCTS, ...MORE_PRODUCTS];

export const productsConfig: ProductItem[] = ALL_PRODUCTS.map((item, index) => {
  const slotNumber = index + 1;
  const padded = String(slotNumber).padStart(2, "0");

  return {
    id: `ard-product-${padded}`,
    slotNumber,
    slug: `produk-${padded}`,
    name: item.name,
    category: item.category,
    price: item.price,
    description: item.description,
    image: item.image,
    inStock: true,
    featured: Boolean(item.featured),
    variants: [],
  };
});

export const TOTAL_CATALOG_CAPACITY = productsConfig.length;
