export const COMPANY_INFO = {
  name: 'Chastin Coffee',
  subName: 'Membangkitkan Semangat',
  fullName: 'Chastin Coffee',
  whatsappNumber: '6282182368116',
  whatsappDisplay: '+62 821-8236-8116',
  email: 'chastincoffe@gmail.com',
  address: 'Bengkulu',
  shortAddress: 'Bengkulu',
  hoursWeekday: 'Senin – Jumat: 07.30 – 22.00 WIB',
  hoursWeekend: 'Sabtu – Minggu: 07.00 – 23.00 WIB',
  mapsUrl: 'https://maps.google.com/?q=Bintaro+Sektor+7+Tangerang+Selatan',
  shopeeUrl: 'https://shopee.co.id/chastincoffee',     // Ganti dengan link toko Shopee Anda
  instagramHandle: '@chastin_coffee',                      // Ganti dengan username Instagram Anda
  instagramUrl: 'https://instagram.com/chastin_coffee',    // Ganti dengan link profil Instagram Anda
};

export const MENU_PAGES = [
  { id: 'beranda', num: '01', label: 'Beranda' },
  { id: 'tentang', num: '02', label: 'Tentang Kami' },
  { id: 'proses', num: '03', label: 'Proses Pengolahan', badge: '5 Tahap' },
  { id: 'koleksi', num: '04', label: 'Katalog Produk' },
  { id: 'b2b', num: '05', label: 'Kemitraan B2B' },
  { id: 'lokasi', num: '06', label: 'Lokasi & Kontak' },
];

export const PRODUCTS = [
  {
    id: 1,
    name: 'Arabica',
    category: 'Single Origin',
    process: 'Natural Process Petik Merah',
    notes: 'Bolu, Banana',
    image: 'robusta.png',
  },
  {
    id: 2,
    name: 'House Blend',
    category: 'House Blend',
    notes: 'Choco, Banana, Caramel',
    image: 'houseblend.png',
  },
  {
    id: 3,
    name: 'Robusta',
    category: 'Single Origin',
    process: 'G1 High Quality',
    notes: 'Nutty, Caramel, Choco',
    image: 'arabica.png',
  },
  
];

export const PROCESS_STEPS = [
  {
    step: 1,
    num: '01',
    pillTitle: '01. Panen Ceri Merah',
    tag: 'Tahap Pertama • Selective Harvesting',
    title: 'Panen Petik Merah',
    badge: 'Biji Kopi Asli Bengkulu',
    description:
      'Kami hanya memetik buah kopi (cherry) yang telah matang sempurna berwarna merah tua dengan kadar gula (Brix) optimal. Pemetikan selektif ini memastikan rasa manis alami dan bebas dari rasa sepat buah mentah.',
    image: 'BijiKopiMentah.jpeg',
  },
  {
    step: 2,
    num: '02',
    pillTitle: '02. Fermentasi & Pasca-Panen',
    tag: 'Tahap Kedua • Post-Harvest Processing',
    title: 'Fermentasi & Pengolahan Pasca-Panen',
    badge: 'Washed • Honey • Anaerobic Natural',
    description:
      'Ceri kopi disortir melalui perambangan air, lalu diolah menggunakan metode Full Washed, Honey, maupun Natural Anaerobic dalam tangki tertutup selama 36–72 jam untuk membentuk kompleksitas aroma buah dan floral yang khas.',
    image: 'washed.jpeg',
  },
  {
    step: 3,
    num: '03',
    pillTitle: '03. Penjemuran Raised Bed',
    tag: 'Tahap Ketiga • Sun Drying',
    title: 'Penjemuran di Para-Para (Raised Bed)',
    badge: 'Kadar Air Ideal 11% – 12%',
    description:
      'Biji kopi dijemur di atas meja jaring berventilasi (African raised bed) selama 14–21 hari dan dibalik setiap dua jam. Sirkulasi udara merata mencegah jamur dan mengunci kadar air ideal di angka 11,5% sebelum tahap hulling dan sortasi tangan.',
    image: 'jemur.jpeg',
  },
  {
    step: 4,
    num: '04',
    pillTitle: '04. Sangrai Presisi',
    tag: 'Tahap Keempat • Artisan Roasting',
    title: 'Penyangraian Presisi Digital',
    badge: 'Small-Batch Profiling',
    description:
      'Biji hijau (green beans) disangrai dalam small batch menggunakan mesin sangrai modern yang terhubung perangkat lunak pelacak kurva suhu. Setiap profil sangrai dirancang khusus untuk menonjolkan karamelisasi gula alami tanpa rasa gosong.',
    image: 'roast.png',
  },
  {
    step: 5,
    num: '05',
    pillTitle: '05. Seduh & Cupping',
    tag: 'Tahap Kelima • Brewing & Cupping',
    title: 'Uji Cita Rasa & Penyeduhan',
    badge: 'Quality Control & Cupping 85+',
    description:
      'Setiap hasil sangrai melewati sesi cupping ketat oleh tim Q-Grader sebelum dikemas dalam kantong katup satu arah (one-way valve). Biji kopi siap diseduh dengan optimal.',
    image: 'Kopi.jpg',
  },
];