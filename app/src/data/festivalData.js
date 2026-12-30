export const FESTIVAL_INFO = {
  name: 'Sriboga Festival 2027',
  theme: 'The World of Wheatopia',
  tagline: 'Celebrate The Taste, Feel The Energy!',
  dateLabel: '29–30 Mei 2027 (Sabtu & Minggu)',
  runDateLabel: 'Minggu, 30 Mei 2027 • Flag-Off 06.00 WIB',
  runTargetIso: '2027-05-30T06:00:00+07:00',
  venue: 'Klenteng Sam Poo Kong',
  address: 'Jalan Simongan No. 129, Semarang Barat',
  city: 'Semarang, Jawa Tengah',
  organizer: 'PT Sriboga Flour Mill',
  email: 'festival@sriboga.co.id',
  phone: '+62 24 5550 2027',
  social: '@sribogafestival',
};

export const OVERVIEW_STATS = [
  {
    value: '8 Tenant',
    label: 'Kurasi Makanan, Minuman & Brand Kolaborasi',
    accent: 'bg-festival-orange text-white',
  },
  {
    value: '5K & 10K',
    label: 'Sriboga Run + Zumba & Inside Flow',
    accent: 'bg-festival-yellow text-festival-navy',
  },
  {
    value: '2 Hari',
    label: '6 Guest Stars, 2 Celebrity Chef & Lomba',
    accent: 'bg-festival-red text-white',
  },
];

export const FESTIVAL_ENTRY_TICKETS = [
  {
    id: 'early-entry',
    name: 'Early Entry Pass',
    price: 25000,
    timeWindow: 'Wajib Check-In Sebelum 16.00 WIB',
    badge: 'HEMAT • WAJIB < 16.00 WIB',
    desc: 'Wajib hadir & scan masuk sebelum pukul 16.00 WIB (jika lewat 16.00 WIB tiket hangus dan bukan tanggung jawab panitia). Akses bazar 8 tenant, lomba, dan baking demo.',
    accent: 'bg-festival-yellow text-festival-navy border-festival-navy',
  },
  {
    id: 'regular-entry',
    name: 'Regular Entry Pass',
    price: 45000,
    timeWindow: 'Bebas Jam Masuk (10.00 – 22.00 WIB)',
    badge: 'ALL-DAY & KONSER MALAM',
    desc: 'Bebas jam kedatangan sepanjang hari hingga acara malam selesai, termasuk panggung utama Guest Star Day 1 & Day 2 di Sam Poo Kong.',
    accent: 'bg-festival-navy text-white border-festival-yellow',
  },
];

export const CELEBRITY_CHEFS = [
  {
    name: 'Chef Achen',
    role: 'Celebrity Pastry & Baking Chef',
    session: 'Sabtu & Minggu • 13.00 – 14.00 WIB',
    highlight: 'Live Baking Demo & Kreasi Tepung Sriboga',
  },
  {
    name: 'Tintin Reyner',
    role: 'Celebrity Chef & Baking Author',
    session: 'Sabtu & Minggu • 13.00 – 14.00 WIB',
    highlight: 'Workshop Artisan Pastry & Tips Anti Gagal',
  },
];

export const GUEST_STARS = {
  day1: {
    label: 'Day 1 • Sabtu, 29 Mei 2027',
    theme: 'Family, Competition, Culinary & Pop Music',
    artists: [
      { name: 'Guyon Waton', genre: 'Pop Jawa / Koplo' },
      { name: 'Aftershine', genre: 'Pop Ambyar' },
      { name: 'Hendra Kumbara', genre: 'Pop Nusantara' },
    ],
  },
  day2: {
    label: 'Day 2 • Minggu, 30 Mei 2027',
    theme: 'Sportainment, Culinary & Live Music',
    artists: [
      { name: 'Perunggu', genre: 'Rock Alternatif / Indie' },
      { name: 'Good Morning Everyone (GME)', genre: 'Pop Indie Semarang' },
      { name: 'The Changcuters', genre: 'Rock & Roll' },
    ],
  },
};

export const RUNDOWN_DATA = {
  day1: {
    title: 'DAY 1 — SABTU, 29 MEI 2027',
    subtitle: 'Family, Competition, Culinary & Pop Music',
    items: [
      { no: 1, time: '08.00 – 09.00', duration: '60 mnt', activity: 'Open Gate & Early Entry', tag: 'Gate' },
      { no: 2, time: '09.00 – 09.30', duration: '30 mnt', activity: 'Opening Ceremony', tag: 'Stage' },
      { no: 3, time: '09.30 – 11.00', duration: '90 mnt', activity: 'Lomba Kreativitas Anak TK & SD', tag: 'Kompetisi' },
      { no: 4, time: '09.30 – 12.00', duration: '150 mnt', activity: 'Lomba Sempoa (Tingkat Provinsi Jawa Tengah)', tag: 'Kompetisi' },
      { no: 5, time: '11.00 – 12.30', duration: '90 mnt', activity: 'Kompetisi Marching Band Anak (TK & SD)', tag: 'Kompetisi' },
      { no: 6, time: '12.30 – 13.00', duration: '30 mnt', activity: 'Ishoma & Festival Exploration (8 Tenant)', tag: 'Culinary' },
      { no: 7, time: '13.00 – 14.00', duration: '60 mnt', activity: 'Baking Demo Celebrity Chef: Chef Achen & Tintin Reyner', tag: 'Chef', highlight: true },
      { no: 8, time: '14.00 – 15.00', duration: '60 mnt', activity: 'Noraebang & K-Pop Community', tag: 'Community' },
      { no: 9, time: '15.00 – 15.30', duration: '30 mnt', activity: 'Awarding Competition', tag: 'Stage' },
      { no: 10, time: '15.30 – 16.00', duration: '30 mnt', activity: 'Interactive Games & Sponsor Activation', tag: 'Fun' },
      { no: 11, time: '16.00 – 17.30', duration: '90 mnt', activity: 'Regular Entry & Local Music Performance', tag: 'Music' },
      { no: 12, time: '17.30 – 18.30', duration: '60 mnt', activity: 'Ishoma & Stage Preparation', tag: 'Break' },
      { no: 13, time: '18.30 – 19.00', duration: '30 mnt', activity: 'Opening Band', tag: 'Music' },
      { no: 14, time: '19.00 – 20.00', duration: '60 mnt', activity: 'Guest Star Day 1 — Hendra Kumbara & Aftershine', tag: 'Guest Star', highlight: true },
      { no: 15, time: '20.00 – 20.30', duration: '30 mnt', activity: 'Sponsor Activation & Changeover', tag: 'Stage' },
      { no: 16, time: '20.30 – 21.30', duration: '60 mnt', activity: 'Guest Star Day 1 — Guyon Waton', tag: 'Guest Star', highlight: true },
      { no: 17, time: '21.30 – 22.00', duration: '30 mnt', activity: 'Closing Day 1', tag: 'Stage' },
    ],
  },
  day2: {
    title: 'DAY 2 — MINGGU, 30 MEI 2027',
    subtitle: 'Sportainment, Culinary & Live Music',
    items: [
      { no: 1, time: '04.30 – 05.30', duration: '60 mnt', activity: 'Runner Gathering & Registration Check', tag: 'Run' },
      { no: 2, time: '05.30 – 06.00', duration: '30 mnt', activity: 'Warm Up & Preparation', tag: 'Run' },
      { no: 3, time: '06.00 – 06.15', duration: '15 mnt', activity: 'Flag Off Sriboga Run 10K & 5K', tag: 'Run', highlight: true },
      { no: 4, time: '06.15 – 08.30', duration: '135 mnt', activity: 'Sriboga Run & Finisher Activities', tag: 'Run' },
      { no: 5, time: '06.30 – 07.30', duration: '60 mnt', activity: 'Zumba Party (High-Energy Group Workout)', tag: 'Sport' },
      { no: 6, time: '07.30 – 08.30', duration: '60 mnt', activity: 'Inside Flow (Mindful Movement Experience)', tag: 'Sport' },
      { no: 7, time: '08.30 – 09.00', duration: '30 mnt', activity: 'Awarding Sriboga Run (Podium 10K, Best 5K & Best Costume)', tag: 'Award', highlight: true },
      { no: 8, time: '09.00 – 10.00', duration: '60 mnt', activity: 'Morning Guest Star — Good Morning Everyone (GME)', tag: 'Guest Star', highlight: true },
      { no: 9, time: '10.00 – 11.00', duration: '60 mnt', activity: 'Open Festival & Culinary Exploration (8 Tenant)', tag: 'Culinary' },
      { no: 10, time: '11.00 – 12.00', duration: '60 mnt', activity: 'Baking Competition', tag: 'Kompetisi' },
      { no: 11, time: '12.00 – 13.00', duration: '60 mnt', activity: 'Ishoma', tag: 'Break' },
      { no: 12, time: '13.00 – 14.00', duration: '60 mnt', activity: 'Baking Demo Celebrity Chef: Chef Achen & Tintin Reyner', tag: 'Chef', highlight: true },
      { no: 13, time: '14.00 – 15.00', duration: '60 mnt', activity: 'Family Games & Community Activation', tag: 'Fun' },
      { no: 14, time: '15.00 – 16.00', duration: '60 mnt', activity: 'Sponsor Activation & Entertainment', tag: 'Stage' },
      { no: 15, time: '16.00 – 17.30', duration: '90 mnt', activity: 'Regular Entry & Local Music Performance', tag: 'Music' },
      { no: 16, time: '17.30 – 18.30', duration: '60 mnt', activity: 'Ishoma & Stage Preparation', tag: 'Break' },
      { no: 17, time: '18.30 – 19.00', duration: '30 mnt', activity: 'Opening Band', tag: 'Music' },
      { no: 18, time: '19.00 – 20.00', duration: '60 mnt', activity: 'Guest Star Day 2 — Perunggu', tag: 'Guest Star', highlight: true },
      { no: 19, time: '20.00 – 20.30', duration: '30 mnt', activity: 'Sponsor Activation & Changeover', tag: 'Stage' },
      { no: 20, time: '20.30 – 21.30', duration: '60 mnt', activity: 'Guest Star Finale — The Changcuters', tag: 'Guest Star', highlight: true },
      { no: 21, time: '21.30 – 22.00', duration: '30 mnt', activity: 'Grand Closing Sriboga Festival 2027', tag: 'Stage' },
    ],
  },
};

export const RUN_PRIZES = [
  {
    category: '10K Men (Pria)',
    badge: 'PODIUM 10K PUTRA',
    items: [
      { rank: 'Podium 1', prize: 'Rp 4.500.000' },
      { rank: 'Podium 2', prize: 'Rp 3.000.000' },
      { rank: 'Podium 3', prize: 'Rp 1.500.000' },
    ],
  },
  {
    category: '10K Women (Wanita)',
    badge: 'PODIUM 10K PUTRI',
    items: [
      { rank: 'Podium 1', prize: 'Rp 4.500.000' },
      { rank: 'Podium 2', prize: 'Rp 3.000.000' },
      { rank: 'Podium 3', prize: 'Rp 1.500.000' },
    ],
  },
  {
    category: '5K Best Finisher',
    badge: 'KATEGORI 5K',
    items: [
      { rank: 'Best Male 5K', prize: 'Rp 2.000.000' },
      { rank: 'Best Female 5K', prize: 'Rp 2.000.000' },
    ],
  },
  {
    category: 'Best Costume Award',
    badge: 'SPECIAL PRIZE',
    items: [
      { rank: 'Best Costume 1', prize: 'Rp 1.500.000' },
      { rank: 'Best Costume 2', prize: 'Rp 1.000.000' },
    ],
  },
];

export const FESTIVAL_ACTIVITIES = [
  {
    id: 'food-bazaar',
    title: 'Food & Brand Collaboration Bazaar',
    category: '8 Curated Tenants',
    time: '29–30 Mei • 10.00–22.00 WIB',
    zone: 'Area Klenteng Sam Poo Kong',
    shortDesc:
      '8 tenant pilihan eksklusif yang menghadirkan variasi makanan, minuman segar, dan produk brand kolaborasi spesial Wheatopia.',
    fullDesc:
      'Nikmati 8 tenant terkurasi khusus untuk Sriboga Festival 2027! Menghadirkan perpaduan tenant makanan berbasis tepung unggulan, booth minuman kekinian, serta brand kolaborasi pilihan dengan menu edisi khusus festival.',
    highlights: ['8 Tenant Terkurasi', 'Makanan, Minuman & Brand Collab', 'Early 25K / Regular 45K'],
    image: './images/activity-bazaar.jpg',
    badge: '8 TENANT KURASI',
    layoutClass: 'lg:col-span-7 lg:row-span-2 min-h-[380px] lg:min-h-[480px]',
    themeClass: 'bg-festival-navy text-white',
    accentBg: 'bg-festival-orange text-white',
  },
  {
    id: 'cooking-baking-demo',
    title: 'Baking Demo Celebrity Chef',
    category: 'Chef Achen & Tintin Reyner',
    time: 'Sabtu & Minggu • 13.00–14.00 WIB',
    zone: 'Main Culinary Stage — Sam Poo Kong',
    shortDesc:
      'Saksikan live baking demo langsung bersama dua celebrity chef ternama: Chef Achen dan Tintin Reyner!',
    fullDesc:
      'Dapatkan teknik rahasia membuat pastry berlapis, cake lembut, dan kreasi roti modern langsung dari Chef Achen dan Tintin Reyner. Tersedia sesi tanya jawab interaktif dan tips bisnis kuliner bersama tim Sriboga.',
    highlights: ['Chef Achen', 'Tintin Reyner', 'Sabtu & Minggu 13.00 WIB'],
    image: './images/activity-cooking.jpg',
    badge: 'CELEBRITY CHEF',
    layoutClass: 'lg:col-span-5 min-h-[260px]',
    themeClass: 'bg-festival-cream-warm text-festival-navy border-2 border-festival-navy',
    accentBg: 'bg-festival-yellow text-festival-navy',
  },
  {
    id: 'cooking-competition',
    title: 'Kompetisi Anak, Sempoa & Baking',
    category: 'Family & Provincial Arena',
    time: 'Sabtu 09.30 WIB & Minggu 11.00 WIB',
    zone: 'Arena Lomba Sam Poo Kong',
    shortDesc:
      'Lomba Kreativitas Anak TK & SD, Lomba Sempoa Tingkat Provinsi Jawa Tengah, Marching Band Anak, hingga Baking Competition.',
    fullDesc:
      'Sabtu pagi dipenuhi energi keluarga dengan Lomba Kreativitas Anak TK & SD, Kompetisi Marching Band Anak, dan Lomba Sempoa tingkat Provinsi Jawa Tengah. Dilanjutkan Baking Competition di hari Minggu pukul 11.00 WIB.',
    highlights: ['Lomba Anak & Marching Band', 'Sempoa Prov. Jateng', 'Baking Competition'],
    image: './images/overview-culinary.jpg',
    badge: 'FAMILY & BAKING',
    layoutClass: 'lg:col-span-5 min-h-[230px]',
    themeClass: 'bg-festival-yellow text-festival-navy border-2 border-festival-navy',
    accentBg: 'bg-festival-navy text-white',
  },
  {
    id: 'live-entertainment',
    title: 'Live Music & K-Pop Noraebang',
    category: '6 Guest Stars • 2 Hari',
    time: '29–30 Mei • Pagi & Malam',
    zone: 'Main Stage Sam Poo Kong',
    shortDesc:
      'Day 1: Guyon Waton, Aftershine & Hendra Kumbara + Noraebang. Day 2: GME, Perunggu & The Changcuters!',
    fullDesc:
      'Panggung musik spektakuler selama 2 hari penuh! Hari Sabtu diramaikan Noraebang & K-Pop Community lalu malam puncak bersama Hendra Kumbara, Aftershine, dan Guyon Waton. Hari Minggu dibuka Good Morning Everyone (GME) dan ditutup meriah oleh Perunggu serta The Changcuters.',
    highlights: ['Day 1: Guyon Waton, Aftershine, Hendra Kumbara', 'Day 2: GME, Perunggu, The Changcuters'],
    image: './images/activity-music.jpg',
    badge: '6 GUEST STARS',
    layoutClass: 'lg:col-span-7 min-h-[280px]',
    themeClass: 'bg-festival-red text-white',
    accentBg: 'bg-festival-yellow text-festival-navy',
  },
  {
    id: 'sriboga-run',
    title: 'Sriboga Run, Zumba & Inside Flow',
    category: 'Sportainment Day 2',
    time: 'Minggu, 30 Mei • Mulai 04.30 WIB',
    zone: 'Start & Finish — Sam Poo Kong',
    shortDesc:
      'Lari pagi 5K & 10K berhadiah podium jutaan rupiah, dilanjutkan Zumba Party dan sesi mindful Inside Flow!',
    fullDesc:
      'Minggu pagi penuh sportainment! Mulai pukul 06.00 WIB untuk Flag-Off Sriboga Run 10K & 5K, dilanjutkan Zumba Party (06.30 WIB) dan Inside Flow (07.30 WIB), serta Awarding Podium 10K Men/Women, Best Male/Female 5K, dan Best Costume.',
    highlights: ['5K (245K) & 10K (325K)', 'Total Podium Jutaan Rupiah', 'Zumba & Inside Flow'],
    image: './images/sriboga-run.jpg',
    badge: 'SPORTAINMENT',
    isRunHighlight: true,
    layoutClass: 'lg:col-span-5 min-h-[280px]',
    themeClass: 'bg-gradient-to-br from-festival-orange to-festival-red text-white',
    accentBg: 'bg-white text-festival-orange-deep',
  },
];

export const TICKET_CATEGORIES = [
  {
    id: '5k',
    code: 'CAT-5K',
    name: '5K Fun & Community Run',
    subtitle: 'Cocok untuk pelari pemula, keluarga, & komunitas',
    distance: '5 KM',
    flagOff: '06.00 WIB',
    price: 245000,
    remainingQuota: 380,
    totalQuota: 1500,
    status: 'Available',
    accentColor: 'orange',
    badgeText: 'BEST MALE/FEMALE 2 JT',
    benefits: [
      'Jersey Resmi Sriboga Run 2027',
      'Nomor BIB & Medali Finisher Wheatopia',
      'Gratis Akses Sriboga Festival Hari Minggu (selama tidak keluar area setelah Run)',
      'Refreshment & Hydration Pack',
      'Peluang Hadiah Best Male & Female Rp 2.000.000',
    ],
  },
  {
    id: '10k',
    code: 'CAT-10K',
    name: '10K Competitive Race Run',
    subtitle: 'Kategori jarak jauh berhadiah Podium Men & Women',
    distance: '10 KM',
    flagOff: '06.00 WIB',
    price: 325000,
    remainingQuota: 210,
    totalQuota: 1000,
    status: 'Selling Fast',
    accentColor: 'navy',
    badgeText: 'PODIUM HINGGA 4,5 JT',
    benefits: [
      'Jersey Pro Dry-Fit Sriboga 10K',
      'Timing Chip + Nomor BIB Resmi',
      'Gratis Akses Sriboga Festival Hari Minggu (selama tidak keluar area setelah Run)',
      'Medali Finisher Logam Eksklusif',
      'Perebutan Podium Men & Women (Juara 1 Rp 4,5 Juta)',
    ],
  },
];

export const JERSEY_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const ADMIN_FEE = 5000;

export const PAYMENT_METHODS = [
  {
    id: 'qris',
    name: 'QRIS Instant Pay',
    shortName: 'QRIS',
    subtitle: 'GoPay, OVO, DANA, ShopeePay, BCA/Mandiri QR',
    badge: 'Otomatis & Instan',
    accountLabel: 'Merchant Reference',
    accountValue: 'ID10270530SRIBOGA',
    instruction:
      'Scan QR code simulasi di bawah menggunakan aplikasi e-wallet atau mobile banking Anda, lalu tekan tombol konfirmasi simulasi.',
  },
  {
    id: 'va',
    name: 'Virtual Account',
    shortName: 'VA Bank',
    subtitle: 'BCA, Mandiri, BNI, BRI Virtual Account',
    badge: 'Verifikasi Otomatis',
    accountLabel: 'Nomor Virtual Account (Simulasi)',
    accountValue: '8801 2027 0530 9912',
    instruction:
      'Salin nomor Virtual Account simulasi di atas dan pilih menu Transfer VA di mobile banking Anda.',
  },
  {
    id: 'ewallet',
    name: 'E-Wallet Express',
    shortName: 'E-Wallet',
    subtitle: 'Bayar langsung via GoPay / OVO / DANA',
    badge: '1-Tap Simulasi',
    accountLabel: 'ID Tagihan E-Wallet',
    accountValue: 'EWL-SRB-2027-0530',
    instruction:
      'Notifikasi permintaan pembayaran simulasi akan dikirim ke nomor WhatsApp/E-Wallet terdaftar.',
  },
  {
    id: 'transfer',
    name: 'Bank Transfer Manual',
    shortName: 'Transfer',
    subtitle: 'Transfer antar bank ke rekening panitia',
    badge: 'Simulasi Konfirmasi',
    accountLabel: 'Bank Mandiri • PT Sriboga Festival (Simulasi)',
    accountValue: '122-00-2027-8899-0',
    instruction:
      'Lakukan transfer sesuai nominal total hingga 3 digit terakhir, kemudian klik tombol Simulasi Bayar Sekarang.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Festival Suasana di Sam Poo Kong',
    category: 'Culinary',
    caption: '8 tenant kurasi makanan, minuman, dan brand kolaborasi di Jl. Simongan No. 129.',
    image: './images/hero-festival.jpg',
    spanClass: 'md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto md:h-[430px]',
  },
  {
    id: 'gal-2',
    title: 'Sriboga Run 5K & 10K Semarang',
    category: 'Run',
    caption: 'Flag-off Minggu 30 Mei pukul 06.00 WIB dengan rute ikonik Semarang Barat.',
    image: './images/sriboga-run.jpg',
    spanClass: 'md:col-span-5 aspect-[4/3] md:h-[205px]',
  },
  {
    id: 'gal-3',
    title: 'Baking Demo Chef Achen & Tintin Reyner',
    category: 'Culinary',
    caption: 'Sesi spesial baking demo pukul 13.00–14.00 WIB di hari Sabtu & Minggu.',
    image: './images/activity-cooking.jpg',
    spanClass: 'md:col-span-5 aspect-[4/3] md:h-[205px]',
  },
  {
    id: 'gal-4',
    title: '6 Guest Star Spektakuler',
    category: 'Stage',
    caption: 'Guyon Waton, Aftershine, Hendra Kumbara, GME, Perunggu & The Changcuters.',
    image: './images/activity-music.jpg',
    spanClass: 'md:col-span-4 aspect-[4/3] md:h-[260px]',
  },
  {
    id: 'gal-5',
    title: 'Kreasi Tepung & Pastry Artisan',
    category: 'Culinary',
    caption: 'Inspirasi bakery dan hidangan spesial dari Baking Competition & Chef Demo.',
    image: './images/overview-culinary.jpg',
    spanClass: 'md:col-span-4 aspect-[4/3] md:h-[260px]',
  },
  {
    id: 'gal-6',
    title: '8 Tenant Pilihan & Brand Kolaborasi',
    category: 'Culinary',
    caption: 'Kurasi kuliner makanan, minuman segar, dan kolaborasi eksklusif festival.',
    image: './images/activity-bazaar.jpg',
    spanClass: 'md:col-span-4 aspect-[4/3] md:h-[260px]',
  },
];

export const VISITOR_INFOS = [
  {
    title: 'Tanggal & Jam Acara',
    detail: '29–30 Mei 2027 (Sabtu–Minggu)',
    sub: 'Early Entry: 10.00–16.00 WIB • Regular Entry: 16.00–22.00 WIB • Run: Minggu 04.30 WIB',
    color: 'bg-festival-orange text-white',
  },
  {
    title: 'Lokasi Acara',
    detail: 'Klenteng Sam Poo Kong',
    sub: 'Jalan Simongan No. 129, Semarang Barat, Kota Semarang, Jawa Tengah',
    color: 'bg-festival-yellow text-festival-navy',
  },
  {
    title: 'Tiket Masuk Festival',
    detail: 'Early 25K • Regular 45K',
    sub: 'Early Entry Rp 25.000 (10.00–16.00) & Regular Entry Rp 45.000 (16.00–Selesai)',
    color: 'bg-festival-navy text-white',
  },
  {
    title: 'Fasilitas & Akses',
    detail: 'Area Wisata Sam Poo Kong',
    sub: '10 menit dari Tugu Muda / Simpang Lima, area parkir luas, water station, drop bag & pos medis',
    color: 'bg-festival-cream-warm text-festival-navy border-2 border-festival-navy',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Apakah masuk ke area Sriboga Festival berbayar?',
    a: 'Ya, tiket masuk festival terbagi menjadi 2 sesi: Early Entry Rp 25.000 (jam 10.00–16.00 WIB) dan Regular Entry Rp 45.000 (jam 16.00–selesai). Khusus anak dengan tinggi badan di bawah 120 cm GRATIS masuk (wajib didampingi orang tua/wali). Selain itu, peserta Sriboga Run 5K & 10K di hari Minggu otomatis gratis akses festival selama tidak keluar dari lokasi setelah Run!',
  },
  {
    q: 'Di mana dan kapan Sriboga Festival 2027 dilaksanakan?',
    a: 'Acara berlangsung pada akhir Mei 2027, tepatnya Sabtu–Minggu tanggal 29–30 Mei 2027 di Klenteng Sam Poo Kong, Jalan Simongan No. 129, Semarang Barat.',
  },
  {
    q: 'Siapa saja Guest Star dan Celebrity Chef yang hadir?',
    a: 'Day 1 (Sabtu, 29 Mei) dimeriahkan Guyon Waton, Aftershine, dan Hendra Kumbara. Day 2 (Minggu, 30 Mei) menghadirkan Good Morning Everyone (GME), Perunggu, dan The Changcuters. Untuk Baking Demo akan hadir 2 celebrity chef yaitu Chef Achen dan Tintin Reyner!',
  },
  {
    q: 'Berapa biaya tiket Sriboga Run dan apa saja hadiah podiumnya?',
    a: 'Tersedia kategori 5K (Rp 245.000) dan 10K (Rp 325.000). Hadiah 10K Men & Women masing-masing: Podium 1 Rp 4.500.000, Podium 2 Rp 3.000.000, Podium 3 Rp 1.500.000. Kategori 5K Best Male & Best Female masing-masing Rp 2.000.000, serta Best Costume Rp 1.500.000 & Rp 1.000.000.',
  },
  {
    q: 'Kenapa login hanya muncul saat membeli tiket Sriboga Run?',
    a: 'Pengunjung bebas mengeksplorasi info festival, rundown, dan lineup tanpa login terlebih dahulu. Login hanya diminta ketika Anda akan membeli tiket Sriboga Run 5K/10K agar sistem dapat menerbitkan BIB dan E-Ticket resmi sesuai data peserta.',
  },
];

export const PARTNERS = [
  'PT Sriboga Flour Mill',
  'Sriboga EasyMix',
  'Klenteng Sam Poo Kong',
  'Semarang Runners Community',
  '8 Curated Culinary & Brand Tenants',
];

export function formatIDR(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}
