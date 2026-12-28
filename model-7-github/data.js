/* مۆدێلی 7: دوکانی جلی کلاسیکی. ئەم فایلە تەنها جێی گۆڕینە. ناو و نرخەکان نموونەن. */
window.SHOP = {
  name: ["H", "Heritage"],
  whatsapp: "9647503233792",
  /* بەشەکان. phone / wide = شوێنی دوگمەکە لەسەر وێنەکە (لە سەدا: x, y). بەشی بەتاڵ خۆی دەشاردرێتەوە */
  zones: [
    { id: "knit",   icon: "knit",   name: "بلووز",         ar: "كنزات",        en: "Knitwear", phone: [15, 25],   wide: [24, 32] },
    { id: "shirts", icon: "shirt",  name: "کراس و تیشێرت", s: "کراس", ar: "قمصان وتيشيرت", en: "Shirts",   phone: [14, 52],   wide: [22.5, 60] },
    { id: "coats",  icon: "coat",   name: "پاڵتۆ",         ar: "معاطف",        en: "Coats",    phone: [84, 27],   wide: [79.5, 31] },
    { id: "jackets", icon: "coat",  name: "چاکەت",         ar: "جاكيتات",      en: "Jackets",  phone: [88, 50],   wide: [81, 63] },
    { id: "pants",  icon: "pants",  name: "پانتۆڵ",        ar: "بناطيل",       en: "Trousers", phone: [14, 77],   wide: [16, 81] }
  ],
  kinds: {},
  /* مانیکانەکان: کراس و پانتۆڵ پێکەوە بە نرخی ئۆفەر.
     dot = شوێنی دوگمەکە، box = [x ناوەڕاست, سەرەوە, خوارەوە] لە سەدا */
  sets: [
    { id: "set1", name: "کراسی سپی و پانتۆڵی بێژی", ar: "قميص أبيض وبنطلون بيج", en: "White shirt & beige trousers", price: 55000,
      phone: { dot: [33, 39.5], box: [33.1, 30.5, 66.8] }, wide: { dot: [41.3, 41], box: [41.3, 26, 83.5] },
      parts: [{ name: "کراس", ar: "القميص", en: "Shirt", price: 32000, sizes: ["S", "M", "L", "XL", "XXL"], img: "images/set1a.webp" }, { name: "پانتۆڵ", ar: "البنطلون", en: "Trousers", price: 35000, sizes: [30, 32, 34, 36, 38], img: "images/set1b.webp" }] },
    { id: "set2", name: "چاکەتی نیلی و پانتۆڵی خۆڵەمێشی", ar: "جاكيت كحلي وبنطلون رمادي", en: "Navy blazer & grey trousers", price: 120000,
      phone: { dot: [50.8, 41.5], box: [50.8, 30.3, 66.8] }, wide: { dot: [50.7, 43], box: [50.7, 26, 83.5] },
      parts: [{ name: "چاکەت", ar: "الجاكيت", en: "Blazer", price: 100000, sizes: ["S", "M", "L", "XL", "XXL"], img: "images/set2a.webp" }, { name: "پانتۆڵ", ar: "البنطلون", en: "Trousers", price: 40000, sizes: [30, 32, 34, 36, 38], img: "images/set2b.webp" }] },
    { id: "set3", name: "پاڵتۆی کامێل و پانتۆڵی ڕەش", ar: "معطف جملي وبنطلون أسود", en: "Camel coat & black trousers", price: 145000,
      phone: { dot: [68.8, 43.5], box: [68.8, 30.5, 66.8] }, wide: { dot: [60.1, 45], box: [60.1, 26, 83.5] },
      parts: [{ name: "پاڵتۆ", ar: "المعطف", en: "Coat", price: 130000, sizes: ["S", "M", "L", "XL", "XXL"], img: "images/set3a.webp" }, { name: "پانتۆڵ", ar: "البنطلون", en: "Trousers", price: 38000, sizes: [30, 32, 34, 36, 38], img: "images/set3b.webp" }] }
  ],
  products: [
    { id: "k1", zone: "knit", name: "چاکەتی چنراوی نیلی", brand: "", type: "men", price: 45000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/k1.webp"], bg: ["#f6ecdf", "#d3b48f"] },
    { id: "k3", zone: "knit", name: "بلووزی خۆڵەمێشی", brand: "", type: "men", price: 38000, old: 45000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/k3.webp"], bg: ["#e3ecf5", "#a3bcd6"] },
    { id: "k4", zone: "knit", name: "بلووزی یەخەدار", brand: "", type: "men", price: 36000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/k4.webp"], bg: ["#e8eee0", "#aebc98"] },
    { id: "k2", zone: "knit", name: "بلووزی ڕەش", brand: "", type: "men", price: 38000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/k2.webp"], bg: ["#f8ecd0", "#dcae5e"] },
    { id: "sh1", zone: "shirts", name: "کراسی بێژی", brand: "", type: "men", price: 28000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/sh1.webp"], bg: ["#e8eee0", "#aebc98"] },
    { id: "tee2", zone: "shirts", name: "تیشێرتی سپی", brand: "", type: "men", price: 15000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/tee2.webp"], bg: ["#e3ecf5", "#a3bcd6"] },
    { id: "tee1", zone: "shirts", name: "تیشێرتی ڕەش", brand: "", type: "men", price: 15000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/tee1.webp"], bg: ["#f6ecdf", "#d3b48f"] },
    { id: "c1", zone: "coats", name: "پاڵتۆی نیلی", brand: "", type: "men", price: 95000, old: 115000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/c1.webp"], bg: ["#f6ecdf", "#d3b48f"] },
    { id: "c3", zone: "coats", name: "پاڵتۆی خوری", brand: "", type: "men", price: 125000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/c3.webp"], bg: ["#f8e4da", "#d99b80"] },
    { id: "c4", zone: "coats", name: "پاڵتۆی دوو ڕیز دوگمە", brand: "", type: "men", price: 135000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/c4.webp"], bg: ["#f8ecd0", "#dcae5e"] },
    { id: "c2", zone: "coats", name: "پاڵتۆی ناوپۆش", brand: "", type: "men", price: 98000, sizes: ["S", "M", "L", "XL", "XXL"], src: ["images/c2.webp"], bg: ["#e3ecf5", "#a3bcd6"] },
    { id: "p4", zone: "pants", name: "پانتۆڵی کرێمی", brand: "", type: "men", price: 35000, sizes: [30, 32, 34, 36, 38], src: ["images/p4.webp"], bg: ["#e8eee0", "#aebc98"] },
    { id: "p1", zone: "pants", name: "پانتۆڵی ڕەش", brand: "", type: "men", price: 35000, old: 42000, sizes: [30, 32, 34, 36, 38], src: ["images/p1.webp"], bg: ["#f8e4da", "#d99b80"] },
    { id: "p3", zone: "pants", name: "پانتۆڵی بێژی", brand: "", type: "men", price: 36000, sizes: [30, 32, 34, 36, 38], src: ["images/p3.webp"], bg: ["#e3ecf5", "#a3bcd6"] },
    { id: "p2", zone: "pants", name: "پانتۆڵی فراوان", brand: "", type: "men", price: 38000, sizes: [30, 32, 34, 36, 38], src: ["images/p2.webp"], bg: ["#f6ecdf", "#d3b48f"] }
  ]
};
