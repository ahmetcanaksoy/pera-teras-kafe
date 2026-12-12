const CONFIG = {
  waNumber: "905000000000",
  tables: [
    "Teras Masa 1",
    "Teras Masa 2",
    "Teras Masa 3",
    "Teras Masa 4",
    "Teras Masa 5",
    "Okey Masa 1",
    "Okey Masa 2",
    "Okey Masa 3",
    "Okey Masa 4",
    "Okey Masa 5"
  ]
};

const CATEGORIES = [
  {
    id: "atelier",
    name: "Kendi Kahveni Oluştur",
    sub: "Barista Atölyesi",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    isAtelier: true
  },
  {
    id: "sicak-kahveler",
    name: "Sıcak Kahveler",
    sub: "Espresso & Türk Kahvesi",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "soguk-kahveler",
    name: "Soğuk Kahveler",
    sub: "Buzlu & Cold Brew",
    img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bitki-caylari",
    name: "Bitki Çayları",
    sub: "Doğal Demleme",
    img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "soguk-icecekler",
    name: "Soğuk İçecekler",
    sub: "Limonata & Milkshake",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "mokteyller",
    name: "Mokteyller",
    sub: "Alkolsüz Özel Karışımlar",
    img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "kruvasanlar",
    name: "Kruvasanlar",
    sub: "Fırından Taze",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "tatlilar",
    name: "Tatlılar",
    sub: "Cheesecake & İmza",
    img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "aperatifler",
    name: "Aperatifler",
    sub: "Paylaşımlık Lezzetler",
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80"
  }
];

const PRODUCTS = [
  { cat: "sicak-kahveler", name: "Geleneksel Türk Kahvesi", price: 100, desc: "Bakır cezvede ağır pişirilmiş, lokum ve su eşliğinde.", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=300&q=80" },
  { cat: "sicak-kahveler", name: "Espresso", price: 110, desc: "Taze çekilmiş %100 Arabica çekirdeklerinden yoğun shot.", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=300&q=80" },
  { cat: "sicak-kahveler", name: "Sıcak Americano", price: 130, desc: "Sıcak su ile dengelenmiş çift shot espresso.", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80" },
  { cat: "sicak-kahveler", name: "Caffè Latte", price: 140, desc: "Espresso üzerine kadifemsi sıcak süt kreması.", img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=300&q=80" },
  { cat: "sicak-kahveler", name: "Karamel Macchiato", price: 155, desc: "Vanilya notaları, sıcak süt ve karamel sos dokunuşu.", img: "https://images.unsplash.com/photo-1485808191679-563ae7720693?auto=format&fit=crop&w=300&q=80" },

  { cat: "soguk-kahveler", name: "Ice Americano", price: 140, desc: "Buz küpleriyle ferahlatıcı sade espresso.", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80" },
  { cat: "soguk-kahveler", name: "Ice Latte", price: 150, desc: "Buz, soğuk süt ve taze espresso dengesi.", img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=300&q=80" },
  { cat: "soguk-kahveler", name: "Ice Karamel Latte", price: 165, desc: "Soğuk süt, espresso ve tatlı karamel aroması.", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80" },
  { cat: "soguk-kahveler", name: "Cold Brew", price: 160, desc: "12 saat soğuk demlenmiş düşük asiditeli yumuşak kahve.", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80" },
  { cat: "soguk-kahveler", name: "Frappe", price: 170, desc: "Buz, süt ve kahvenin köpüklü soğuk yorumu.", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=300&q=80" },

  { cat: "bitki-caylari", name: "Ada Çayı", price: 120, desc: "Taze ada çayı yapraklarıyla demlenmiş rahatlatıcı çay.", img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=300&q=80" },
  { cat: "bitki-caylari", name: "Elma Çayı", price: 120, desc: "Kurutulmuş elma dilimleri ve tarçın çubuğu ile.", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=300&q=80" },
  { cat: "bitki-caylari", name: "Yeşil Çay", price: 120, desc: "Limon dilimi eşliğinde taze demlenmiş yeşil çay.", img: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=300&q=80" },
  { cat: "bitki-caylari", name: "Ihlamur", price: 120, desc: "Bal ve limon eşliğinde klasik kış lezzeti.", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=300&q=80" },
  { cat: "bitki-caylari", name: "Kış Çayı", price: 130, desc: "Zencefil, karanfil, tarçın ve turunçgil harmanı.", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=300&q=80" },
  { cat: "bitki-caylari", name: "Nane Limon", price: 120, desc: "Taze nane yaprakları ve sıkılmış limonla.", img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=300&q=80" },

  { cat: "soguk-icecekler", name: "Ev Yapımı Limonata", price: 110, desc: "Taze limon ve bahçe nanesi yapraklarıyla.", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=300&q=80" },
  { cat: "soguk-icecekler", name: "Çilekli Limonata", price: 125, desc: "Taze çilek püresiyle tatlandırılmış ev limonatası.", img: "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=300&q=80" },
  { cat: "soguk-icecekler", name: "Milkshake", price: 160, desc: "Çikolata, çilek veya muz seçeneğiyle kremsi soğuk içecek.", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=300&q=80" },
  { cat: "soguk-icecekler", name: "Buzlu Çay", price: 90, desc: "Şeftali veya limon aromalı serinletici soğuk çay.", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=300&q=80" },

  { cat: "mokteyller", name: "Tropikal Mango", price: 175, desc: "Mango püresi, taze limon ve ferah soda uyumu.", img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=300&q=80" },
  { cat: "mokteyller", name: "Mavi Lagün", price: 175, desc: "Narenciye notaları ve buzlu ferahlık.", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=300&q=80" },
  { cat: "mokteyller", name: "Orman Meyveli Fizz", price: 180, desc: "Böğürtlen, ahududu ve taze nane yapraklarıyla.", img: "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=300&q=80" },

  { cat: "kruvasanlar", name: "Sade Tereyağlı Kruvasan", price: 140, desc: "Katmanlı, dışı çıtır içi yumuşak taze fırın kruvasanı.", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=300&q=80" },
  { cat: "kruvasanlar", name: "Belçika Çikolatalı Kruvasan", price: 175, desc: "Sıcak çikolata dolgulu, pudra şekeri dokunuşlu.", img: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=300&q=80" },
  { cat: "kruvasanlar", name: "Çilekli & Kremalı Kruvasan", price: 195, desc: "Pastacı kreması ve taze çilek dilimleriyle.", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80" },

  { cat: "tatlilar", name: "Limonlu Cheesecake", price: 250, desc: "Ferah limon soslu, kadifemsi kıvamda dilim.", img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=300&q=80" },
  { cat: "tatlilar", name: "Frambuazlı Cheesecake", price: 250, desc: "Yoğun frambuaz soslu imza cheesecake.", img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=300&q=80" },
  { cat: "tatlilar", name: "San Sebastian Cheesecake", price: 270, desc: "Karamelize üst yüzey, akışkan iç doku ve çikolata sos.", img: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=300&q=80" },
  { cat: "tatlilar", name: "Fıstıklı Soğuk Baklava", price: 220, desc: "Bol sütlü, Antep fıstıklı ve çikolata rendeli.", img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=300&q=80" },

  { cat: "aperatifler", name: "Pera Çıtır Sepet", price: 280, desc: "Baharatlı patates, soğan halkası, sosis, tavuk ve dip soslar.", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80" },
  { cat: "aperatifler", name: "Çıtır Soğan Halkası", price: 140, desc: "8 adet altın sarısı soğan halkası ve barbekü sos.", img: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=300&q=80" },
  { cat: "aperatifler", name: "Patates Kızartması", price: 120, desc: "Özel baharat çeşnili çıtır patates.", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80" },
  { cat: "aperatifler", name: "Lüks Karışık Kuruyemiş", price: 180, desc: "Taze kavrulmuş fındık, fıstık ve badem tabağı.", img: "https://images.unsplash.com/photo-1599599813761-800253a3e578?auto=format&fit=crop&w=300&q=80" }
];

const ATELIER = {
  bases: [
    { name: "Latte", price: 140 },
    { name: "Americano", price: 130 },
    { name: "Ice Latte", price: 150 },
    { name: "Flat White", price: 145 },
    { name: "Frappe", price: 170 }
  ],
  milks: [
    { name: "Normal Süt", price: 0 },
    { name: "Laktozsuz Süt", price: 15 },
    { name: "Yulaf Sütü", price: 25 },
    { name: "Badem Sütü", price: 25 },
    { name: "Sütsüz", price: 0 }
  ],
  syrups: [
    { name: "Sade", price: 0 },
    { name: "Karamel", price: 20 },
    { name: "Vanilya", price: 20 },
    { name: "Fındık", price: 20 },
    { name: "Beyaz Çikolata", price: 25 }
  ]
};
