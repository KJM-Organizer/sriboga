import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  Clock,
  Flame,
  MapPin,
  Music,
  Sparkles,
  Ticket,
  Trophy,
  Utensils,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CELEBRITY_CHEFS,
  FAQ_ITEMS,
  FESTIVAL_ACTIVITIES,
  FESTIVAL_ENTRY_TICKETS,
  FESTIVAL_INFO,
  GALLERY_ITEMS,
  GUEST_STARS,
  OVERVIEW_STATS,
  PARTNERS,
  RUNDOWN_DATA,
  RUN_PRIZES,
  TICKET_CATEGORIES,
  VISITOR_INFOS,
  formatIDR,
} from '../data/festivalData';
import { useAuth } from '../context/AuthContext';
import { useTicketing } from '../context/TicketingContext';
import CountdownTimer from '../components/CountdownTimer';
import {
  IngredientSticker,
  MascotSticker,
  WheatopiaPills,
  WheatopiaStamp,
} from '../components/FloatingStickers';

const MARQUEE_ITEMS = [
  'SAM POO KONG SEMARANG • 29–30 MEI 2027',
  '8 TENANT MAKANAN, MINUMAN & BRAND KOLABORASI',
  'CHEF ACHEN & TINTIN REYNER',
  'GUYON WATON • AFTERSHINE • HENDRA KUMBARA',
  'PERUNGGU • GME • THE CHANGCUTERS',
  'SRIBOGA RUN 5K (245K) & 10K (325K)',
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { requireAuth } = useAuth();
  const { startNewOrder } = useTicketing();

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const stickerY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);

  const [selectedActivity, setSelectedActivity] = useState(null);
  const [activeRundownDay, setActiveRundownDay] = useState('day1');
  const [activeRunTab, setActiveRunTab] = useState('10k');
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const handleJoinRun = (categoryId = '5k') => {
    requireAuth((authedUser) => {
      startNewOrder(categoryId, authedUser);
      navigate('/ticketing');
    });
  };

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const selectedRunTier =
    TICKET_CATEGORIES.find((t) => t.id === activeRunTab) || TICKET_CATEGORIES[0];

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const activeRundown = RUNDOWN_DATA[activeRundownDay];

  return (
    <main className="overflow-x-hidden">
      {/* =========================================================
          1. HERO SECTION — WHEATOPIA 2027 ROYAL BLUE & GOLD STAGE
      ========================================================= */}
      <section
        ref={heroRef}
        className="relative min-h-[96vh] flex flex-col justify-between pt-28 pb-0 bg-wheatopia-blue text-white overflow-hidden"
      >
        {/* Parallax 3D Wheatopia Blue Stage Background */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
          <img
            src="./images/theme/stage-wheatopia.jpg"
            alt="Latar panggung The World of Wheatopia Sriboga Festival 2027"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-wheatopia-deep/90 via-wheatopia-royal/65 to-wheatopia-blue/35" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.22),transparent_48%)]" />
        </motion.div>

        {/* Hero Foreground */}
        <motion.div
          style={{ y: stickerY }}
          className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 my-auto py-8 sm:py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-5">
              <WheatopiaPills />

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex flex-wrap items-center gap-2.5 bg-white/15 backdrop-blur-md border border-white/30 rounded-full px-4 py-1.5 text-xs font-semibold"
              >
                <span className="inline-flex items-center gap-1.5 text-festival-yellow font-mono font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  {FESTIVAL_INFO.dateLabel}
                </span>
                <span className="text-white/40">•</span>
                <span className="inline-flex items-center gap-1.5 text-white/95">
                  <MapPin className="w-3.5 h-3.5 text-festival-yellow" />
                  {FESTIVAL_INFO.venue}, {FESTIVAL_INFO.address}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="font-display text-5xl sm:text-6xl lg:text-[70px] leading-[1.02] tracking-tight drop-shadow-[0_4px_0_#06205C]"
              >
                Celebrate The{' '}
                <span className="inline-block bg-festival-yellow text-festival-navy px-3 py-0.5 rounded-2xl -rotate-1 border-2 border-festival-navy shadow-sticker">
                  Taste,
                </span>{' '}
                <br className="hidden sm:block" />
                Feel The{' '}
                <span className="text-festival-yellow underline decoration-white decoration-4 underline-offset-8">
                  Energy!
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="text-base sm:text-lg text-white/90 max-w-xl leading-relaxed"
              >
                Masuki dunia <strong className="text-festival-yellow">The World of Wheatopia</strong> di{' '}
                <strong>Klenteng Sam Poo Kong Semarang</strong>! Nikmati 8 tenant kurasi makanan, minuman &amp; brand kolaborasi, baking demo{' '}
                <strong>Chef Achen &amp; Tintin Reyner</strong>, konser 6 guest stars, hingga{' '}
                <strong className="text-festival-yellow">Sriboga Run 5K &amp; 10K</strong>!
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('#overview')}
                  className="inline-flex items-center gap-2.5 bg-festival-yellow hover:bg-amber-300 text-festival-navy font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-all hover:-translate-y-1"
                >
                  <span>Explore Festival</span>
                  <ArrowDown className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleJoinRun('5k')}
                  className="inline-flex items-center gap-2.5 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-2xl border-2 border-white shadow-[4px_4px_0px_0px_#FACC15] transition-all hover:-translate-y-1"
                >
                  <Ticket className="w-5 h-5 text-festival-yellow" />
                  <span>Join Sriboga Run</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xs text-white/80 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-festival-yellow shrink-0" />
                Tiket masuk festival mulai Rp 25.000 (Early Entry) &amp; Rp 45.000 (Regular) • Login hanya diminta saat membeli tiket Sriboga Run
              </motion.p>
            </div>

            {/* Hero Key Visual + Mascot & Sack Sprites */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto max-w-xl">
                {/* Key Visual Poster */}
                <div className="bg-white p-2.5 sm:p-3 rounded-[30px] border-4 border-festival-navy shadow-[10px_10px_0px_0px_#FACC15]">
                  <div className="relative rounded-[22px] overflow-hidden">
                    <img
                      src="./images/theme/key-visual-2027.jpg"
                      alt="Key Visual Resmi Sriboga Festival 2027 — The World of Wheatopia"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>

                {/* Floating Mascot & Ingredient Sprites */}
                <MascotSticker
                  pose="welcome"
                  className="hidden sm:block absolute -bottom-10 -left-10 z-20"
                  imgClassName="w-28 md:w-32 h-auto"
                  delay={0.1}
                />
                <MascotSticker
                  pose="run"
                  className="hidden sm:block absolute -bottom-8 -right-8 z-20"
                  imgClassName="w-28 md:w-32 h-auto"
                  delay={0.5}
                />
                <IngredientSticker
                  type="wheat-sack"
                  className="hidden md:block absolute -top-10 -left-8 z-20"
                  imgClassName="w-20 h-auto"
                />
                <IngredientSticker
                  type="flour-sack"
                  className="hidden md:block absolute -top-10 -right-6 z-20"
                  imgClassName="w-20 h-auto"
                  delay={0.6}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Checkered Floor Strip + Golden Wheat Marquee */}
        <div className="relative z-20">
          <div className="h-5 pattern-checker border-t-2 border-festival-navy" />
          <div className="bg-festival-yellow text-festival-navy border-y-2 border-festival-navy py-3 overflow-hidden">
            <div className="flex whitespace-nowrap animate-marquee">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-4 mx-4 font-display text-sm sm:text-base tracking-wide uppercase"
                >
                  <span>{item}</span>
                  <Sparkles className="w-4 h-4 text-wheatopia-blue shrink-0" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. FESTIVAL OVERVIEW — ASYMMETRIC EDITORIAL LAYOUT + ENTRY PASSES
      ========================================================= */}
      <section id="overview" className="relative py-20 sm:py-28 bg-festival-cream pattern-dots overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Visual Composition */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full bg-wheatopia-blue rounded-[36px] border-2 border-festival-navy" />
                <div className="relative rounded-[36px] overflow-hidden border-2 border-festival-navy bg-white">
                  <img
                    src="./images/activity-bazaar.jpg"
                    alt="Kemeriahan 8 tenant kuliner Wheatopia"
                    className="w-full h-[380px] sm:h-[460px] object-cover"
                  />
                </div>

                <WheatopiaStamp className="hidden sm:block absolute -top-12 -right-8 z-20" />
                <MascotSticker
                  pose="thumbsup"
                  className="hidden sm:block absolute -bottom-10 -right-6 z-30"
                  imgClassName="w-24 sm:w-28 h-auto"
                />

                <div className="absolute -bottom-6 left-6 right-28 sm:right-auto sm:w-72 bg-white border-2 border-festival-navy rounded-2xl p-4 shadow-sticker z-20">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-festival-yellow border-2 border-festival-navy flex items-center justify-center shrink-0">
                      <Utensils className="w-5 h-5 text-festival-navy" />
                    </div>
                    <div>
                      <p className="text-xs font-mono font-bold text-wheatopia-blue uppercase">
                        29–30 Mei 2027
                      </p>
                      <p className="text-sm font-extrabold text-festival-navy">
                        Sam Poo Kong, Jl. Simongan No. 129
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Asymmetric Editorial Text & Stats */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6 space-y-6 pt-4 lg:pt-0"
            >
              <div className="inline-flex items-center gap-2 bg-festival-cream-peach text-festival-orange-deep border border-festival-orange/30 rounded-full px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest">
                <Flame className="w-3.5 h-3.5" />
                Tentang Sriboga Festival
              </div>

              <h2 className="font-display text-4xl sm:text-5xl text-festival-navy leading-[1.06]">
                Perayaan Kuliner, Kompetisi, Musik &amp; Lari di Sam Poo Kong
              </h2>

              <p className="text-base sm:text-lg text-festival-muted leading-relaxed">
                Dipersembahkan oleh <strong className="text-festival-navy">{FESTIVAL_INFO.organizer}</strong>,
                Sriboga Festival 2027 hadir di ikon wisata bersejarah <strong className="text-festival-navy">Klenteng Sam Poo Kong, Jalan Simongan No. 129, Semarang Barat</strong> pada akhir Mei 2027 (Sabtu–Minggu, 29–30 Mei 2027).
              </p>

              <p className="text-sm sm:text-base text-festival-muted leading-relaxed">
                Nikmati 8 tenant kurasi (makanan, minuman &amp; brand kolaborasi), Lomba Anak TK &amp; SD, Lomba Sempoa Tingkat Provinsi Jawa Tengah, Baking Demo Celebrity Chef, Zumba, Inside Flow, 6 Guest Stars papan atas, dan Sriboga Run 5K &amp; 10K!
              </p>

              {/* Staggered non-uniform stat blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                {OVERVIEW_STATS.map((stat, i) => (
                  <motion.div
                    key={stat.value}
                    whileHover={{ y: -4, rotate: i % 2 === 0 ? -1 : 1 }}
                    className={`${stat.accent} border-2 border-festival-navy rounded-2xl p-4 shadow-sticker ${i === 1 ? 'sm:-translate-y-2' : ''
                      }`}
                  >
                    <p className="font-display text-3xl sm:text-4xl leading-none">{stat.value}</p>
                    <p className="text-xs font-bold mt-2 leading-snug opacity-95">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Festival Entry Tickets Strip (Early 25K & Regular 45K) */}
          <motion.div
            id="festival-tickets"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="scroll-mt-24 bg-white border-2 border-festival-navy rounded-[32px] p-6 sm:p-8 shadow-festival space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-block bg-festival-orange text-white font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                  Tiket Masuk Sriboga Festival
                </span>
                <h3 className="font-display text-3xl text-festival-navy">
                  Pilih Sesi Masuk Area Festival (Early &amp; Regular Entry)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('/festival-register')}
                className="inline-flex items-center justify-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-transform hover:-translate-y-0.5 shrink-0"
              >
                <Ticket className="w-4 h-4 text-festival-yellow" />
                <span>Daftar &amp; Beli Tiket Festival</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Ketentuan Anak < 120 cm GRATIS sebelum beli tiket */}
            <div className="bg-emerald-50 border-2 border-emerald-600 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4">
              <img
                src="./images/tiket-anak-gratis.jpg"
                alt="Tiket Anak Gratis untuk tinggi maksimal 120 cm"
                className="w-full sm:w-64 rounded-xl border border-emerald-600 object-cover shrink-0"
              />
              <div className="space-y-1 text-center sm:text-left">
                <p className="font-display text-lg sm:text-xl text-emerald-950">
                  Perhatian: Anak Tinggi di Bawah 120 cm GRATIS Masuk!
                </p>
                <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                  Pastikan sebelum membeli tiket: anak dengan tinggi badan maksimal <strong>120 cm</strong> tidak perlu membeli tiket (wajib didampingi orang tua/wali).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FESTIVAL_ENTRY_TICKETS.map((entry) => (
                <div
                  key={entry.id}
                  className={`${entry.accent} border-2 rounded-3xl p-6 flex flex-col justify-between gap-4 shadow-sm`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/20 border border-current/25">
                        {entry.badge}
                      </span>
                      <h4 className="font-display text-2xl sm:text-3xl mt-2">{entry.name}</h4>
                      <p className="font-mono text-xs font-bold mt-1 opacity-90 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Jam Masuk: {entry.timeWindow}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-mono uppercase opacity-75 block">
                        HTM Festival
                      </span>
                      <span className="font-mono font-extrabold text-3xl">
                        {formatIDR(entry.price)}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm opacity-90 leading-relaxed">{entry.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-300 rounded-2xl px-4 py-3 text-xs sm:text-sm text-festival-navy flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong>Info Hari Minggu:</strong> Peserta terdaftar <strong>Sriboga Run 5K &amp; 10K</strong> otomatis{' '}
                <strong className="text-festival-orange">GRATIS akses Sriboga Festival</strong> selama tidak keluar dari lokasi setelah Run!
              </span>
              <button
                type="button"
                onClick={() => navigate('/festival-register')}
                className="font-extrabold text-festival-orange hover:underline shrink-0 text-left"
              >
                Beli Tiket Festival Sekarang →
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          3. FESTIVAL ACTIVITIES — VARIED BENTO SHOWCASE
      ========================================================= */}
      <section id="activities" className="py-20 sm:py-24 bg-festival-cream-warm border-y-2 border-festival-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div className="max-w-2xl space-y-3">
              <span className="inline-block bg-festival-navy text-festival-yellow font-mono text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                5 Zona Pengalaman Utama
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-festival-navy leading-tight">
                Keseruan Sepanjang Akhir Pekan
              </h2>
            </div>
            <p className="text-sm sm:text-base text-festival-muted max-w-md">
              Dari 8 tenant kurasi, lomba anak &amp; sempoa, baking demo 2 celebrity chef, hingga Zumba, Inside Flow, dan konser musik 2 hari!
            </p>
          </motion.div>

          {/* Varied-Size Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {FESTIVAL_ACTIVITIES.map((act, idx) => (
              <motion.article
                key={act.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedActivity(act)}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-festival transition-shadow hover:shadow-2xl flex flex-col justify-between ${act.layoutClass} ${act.themeClass}`}
              >
                {(act.id === 'food-bazaar' || act.id === 'live-entertainment' || act.id === 'sriboga-run') && (
                  <>
                    <img
                      src={act.image}
                      alt={act.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 ${act.id === 'food-bazaar'
                        ? 'bg-gradient-to-t from-festival-navy via-festival-navy/65 to-festival-navy/20'
                        : act.id === 'live-entertainment'
                          ? 'bg-gradient-to-r from-festival-navy/95 via-festival-red/80 to-festival-navy/50'
                          : 'bg-gradient-to-br from-festival-orange/90 via-festival-orange-deep/80 to-festival-navy/90'
                        }`}
                    />
                  </>
                )}

                <div className="relative z-10 p-6 sm:p-7 flex flex-col h-full justify-between gap-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider ${act.accentBg}`}>
                      {act.badge}
                    </span>

                    {(act.id === 'cooking-baking-demo' || act.id === 'cooking-competition') && (
                      <img
                        src={act.image}
                        alt={act.title}
                        className="w-20 h-16 object-cover rounded-2xl border-2 border-festival-navy shadow-sm group-hover:scale-105 transition-transform"
                      />
                    )}
                  </div>

                  <div className="space-y-2.5 mt-auto">
                    <p className="text-xs font-mono uppercase tracking-wider opacity-80 font-semibold">
                      {act.category} • {act.time}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl leading-tight">
                      {act.title}
                    </h3>
                    <p className="text-sm opacity-90 leading-relaxed max-w-xl">
                      {act.shortDesc}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {act.highlights.slice(0, 2).map((h) => (
                          <span
                            key={h}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-black/15 backdrop-blur-sm"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                        <span>{act.isRunHighlight ? 'Lihat Detail & Tiket' : 'Detail Zona'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. LINEUP, CELEBRITY CHEFS & INTERACTIVE 2-DAY RUNDOWN
      ========================================================= */}
      <section id="rundown" className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          {/* Guest Stars & Celebrity Chefs Header Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 6 Guest Stars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-7 bg-festival-cream border-2 border-festival-navy rounded-3xl p-6 sm:p-7 shadow-sticker space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-festival-red text-white border-2 border-festival-navy flex items-center justify-center">
                  <Music className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-festival-orange">
                    Music Lineup • 2 Hari Penuh
                  </span>
                  <h2 className="font-display text-3xl text-festival-navy">
                    Guest Stars Sriboga Festival
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border-2 border-festival-navy rounded-2xl p-4 space-y-2.5">
                  <span className="inline-block bg-festival-navy text-festival-yellow font-mono text-[10px] font-bold px-2.5 py-1 rounded-full">
                    DAY 1 • SABTU, 29 MEI
                  </span>
                  <ul className="space-y-2">
                    {GUEST_STARS.day1.artists.map((a) => (
                      <li key={a.name} className="flex items-center justify-between text-sm">
                        <span className="font-extrabold text-festival-navy">{a.name}</span>
                        <span className="text-[11px] font-mono text-festival-muted">{a.genre}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border-2 border-festival-navy rounded-2xl p-4 space-y-2.5">
                  <span className="inline-block bg-festival-orange text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded-full">
                    DAY 2 • MINGGU, 30 MEI
                  </span>
                  <ul className="space-y-2">
                    {GUEST_STARS.day2.artists.map((a) => (
                      <li key={a.name} className="flex items-center justify-between text-sm">
                        <span className="font-extrabold text-festival-navy">{a.name}</span>
                        <span className="text-[11px] font-mono text-festival-muted">{a.genre}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* 2 Celebrity Chefs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-5 bg-festival-yellow border-2 border-festival-navy rounded-3xl p-6 sm:p-7 shadow-[6px_6px_0px_0px_#0F172A] space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-festival-navy text-festival-yellow flex items-center justify-center">
                  <ChefHat className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-festival-orange-deep">
                    Special Baking Demo
                  </span>
                  <h3 className="font-display text-3xl text-festival-navy">
                    2 Celebrity Chefs
                  </h3>
                </div>
              </div>

              <div className="space-y-3">
                {CELEBRITY_CHEFS.map((chef) => (
                  <div
                    key={chef.name}
                    className="bg-white border-2 border-festival-navy rounded-2xl p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-xl text-festival-navy">{chef.name}</h4>
                      <span className="text-[10px] font-mono font-bold bg-festival-cream-peach text-festival-orange-deep px-2.5 py-1 rounded-full">
                        13.00–14.00 WIB
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-festival-muted mt-0.5">{chef.role}</p>
                    <p className="text-xs text-festival-navy mt-1.5">{chef.highlight}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Interactive 2-Day Full Rundown */}
          <div className="bg-festival-cream-warm border-2 border-festival-navy rounded-[32px] p-6 sm:p-8 shadow-festival space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-block bg-festival-navy text-festival-yellow font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                  Jadwal Resmi Acara
                </span>
                <h3 className="font-display text-3xl sm:text-4xl text-festival-navy">
                  Rundown Sriboga Festival 2027
                </h3>
              </div>

              {/* Day Switcher */}
              <div className="inline-grid grid-cols-2 gap-2 p-1.5 bg-white border-2 border-festival-navy rounded-2xl self-start">
                <button
                  type="button"
                  onClick={() => setActiveRundownDay('day1')}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-colors ${activeRundownDay === 'day1'
                    ? 'bg-festival-navy text-festival-yellow'
                    : 'text-festival-navy hover:bg-festival-cream'
                    }`}
                >
                  Day 1 • Sabtu (29 Mei)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRundownDay('day2')}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-colors ${activeRundownDay === 'day2'
                    ? 'bg-festival-orange text-white'
                    : 'text-festival-navy hover:bg-festival-cream'
                    }`}
                >
                  Day 2 • Minggu (30 Mei)
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeRundownDay}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 bg-white border-2 border-festival-navy rounded-2xl px-5 py-3">
                  <p className="font-display text-xl text-festival-navy">{activeRundown.title}</p>
                  <p className="text-xs font-mono font-bold text-festival-orange">
                    {activeRundown.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {activeRundown.items.map((row) => (
                    <div
                      key={`${activeRundownDay}-${row.no}`}
                      className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 border transition-colors ${row.highlight
                        ? 'bg-festival-yellow/45 border-2 border-festival-navy font-bold'
                        : 'bg-white border-festival-navy/15'
                        }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-festival-navy text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {row.no}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-mono font-bold text-festival-orange">
                            {row.time} WIB • <span className="text-festival-muted">{row.duration}</span>
                          </p>
                          <p className="text-sm font-bold text-festival-navy leading-snug">
                            {row.activity}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-festival-cream-warm border border-festival-navy/15 text-festival-navy shrink-0">
                        {row.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. SRIBOGA RUN HIGHLIGHT — WHEATOPIA BLUE STAGE + PODIUM PRIZES
      ========================================================= */}
      <section
        id="sriboga-run"
        className="relative py-20 sm:py-28 bg-wheatopia-deep text-white overflow-hidden"
      >
        <img
          src="./images/theme/stage-grid-clean.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-wheatopia-deep/85 via-wheatopia-royal/65 to-wheatopia-deep/90 pointer-events-none" />
        <MascotSticker
          pose="flag"
          className="hidden xl:block absolute top-14 right-8 z-20"
          imgClassName="w-32 h-auto"
          delay={0.2}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Large Runner Photo + Live Countdown */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="relative rounded-[32px] overflow-hidden border-2 border-festival-yellow shadow-[8px_8px_0px_0px_#F25C05]">
                <img
                  src="./images/sriboga-run.jpg"
                  alt="Pelari Sriboga Run 2027"
                  className="w-full h-[320px] sm:h-[410px] object-cover"
                />
                <div className="absolute top-4 left-4 bg-festival-yellow text-festival-navy border-2 border-festival-navy px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-sm">
                  Flag-Off: Minggu, 30 Mei 2027 • 06.00 WIB
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-festival-navy via-festival-navy/60 to-transparent">
                  <p className="text-xs font-mono text-festival-yellow uppercase font-bold">
                    {FESTIVAL_INFO.venue}, {FESTIVAL_INFO.address}
                  </p>
                  <p className="font-display text-2xl">
                    Lari 5K &amp; 10K + Zumba Party &amp; Inside Flow!
                  </p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/15 rounded-3xl p-4 sm:p-5">
                <p className="text-[11px] font-mono uppercase tracking-widest text-festival-yellow font-bold mb-3 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  Menuju Garis Start Sriboga Run 2027 (30 Mei 2027)
                </p>
                <CountdownTimer variant="dark" />
              </div>
            </motion.div>

            {/* Right: 5K vs 10K Interactive Selector + Register Now */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-festival-orange text-white px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-widest">
                <Trophy className="w-3.5 h-3.5 text-festival-yellow" />
                Highlight Event • 5K &amp; 10K
              </div>

              <h2 className="font-display text-4xl sm:text-5xl leading-[1.05]">
                Taklukkan Rute <span className="text-festival-yellow">5K &amp; 10K</span> di Sriboga Run 2027
              </h2>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                Runner gathering mulai pukul 04.30 WIB dan flag-off pukul 06.00 WIB di Klenteng Sam Poo Kong. Raih podium juara 10K Men/Women, Best Male/Female 5K, hingga Best Costume!
              </p>

              {/* Category Toggle Tabs */}
              <div className="grid grid-cols-2 gap-3 p-1.5 bg-white/10 rounded-2xl border border-white/15">
                {TICKET_CATEGORIES.map((cat) => {
                  const active = activeRunTab === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveRunTab(cat.id)}
                      className={`py-3 px-4 rounded-xl text-left transition-all ${active
                        ? 'bg-festival-yellow text-festival-navy shadow-md font-extrabold'
                        : 'text-white/80 hover:text-white font-semibold'
                        }`}
                    >
                      <span className="block font-mono text-[11px] uppercase opacity-75">
                        {cat.distance} • {formatIDR(cat.price)}
                      </span>
                      <span className="block font-display text-lg sm:text-xl leading-tight mt-0.5">
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Tier Details Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRunTier.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white text-festival-navy rounded-3xl p-6 border-2 border-festival-yellow shadow-[6px_6px_0px_0px_#F25C05] space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-festival-navy/10 pb-4">
                    <div>
                      <span className="inline-block bg-festival-cream-peach text-festival-orange-deep text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full">
                        {selectedRunTier.badgeText}
                      </span>
                      <h3 className="font-display text-2xl mt-1">{selectedRunTier.name}</h3>
                      <p className="text-xs text-festival-muted">{selectedRunTier.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-mono uppercase text-festival-muted font-bold">
                        Biaya Pendaftaran
                      </p>
                      <p className="font-mono font-extrabold text-2xl sm:text-3xl text-festival-orange">
                        {formatIDR(selectedRunTier.price)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedRunTier.benefits.map((b) => (
                      <div key={b} className="flex items-start gap-2 text-xs sm:text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs font-mono text-festival-muted">
                      Kuota tersisa:{' '}
                      <strong className="text-festival-navy">
                        {selectedRunTier.remainingQuota} / {selectedRunTier.totalQuota} slot
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleJoinRun(selectedRunTier.id)}
                      className="inline-flex items-center justify-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-all hover:-translate-y-0.5"
                    >
                      <span>Register Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Podium & Prize Pool Breakdown */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-festival-yellow text-festival-navy flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-festival-yellow font-bold">
                    Awarding Sriboga Run • Pukul 08.30 WIB
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-white">
                    Podium &amp; Total Hadiah Lomba
                  </h3>
                </div>
              </div>
              <span className="inline-block bg-festival-orange text-white font-mono text-xs font-bold px-3.5 py-1.5 rounded-full self-start sm:self-auto">
                10K Men &amp; Women • 5K Best • Best Costume
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {RUN_PRIZES.map((group) => (
                <div
                  key={group.category}
                  className="bg-white text-festival-navy rounded-2xl p-5 border-2 border-festival-yellow space-y-3"
                >
                  <span className="inline-block bg-festival-navy text-festival-yellow font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {group.badge}
                  </span>
                  <h4 className="font-display text-xl">{group.category}</h4>
                  <ul className="space-y-2 pt-1 border-t border-festival-navy/10">
                    {group.items.map((it) => (
                      <li key={it.rank} className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-festival-muted">{it.rank}</span>
                        <span className="font-mono font-extrabold text-festival-orange">
                          {it.prize}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. GALLERY — ASYMMETRIC MASONRY WITH LIGHTBOX
      ========================================================= */}
      <section id="gallery" className="py-20 sm:py-24 bg-festival-cream pattern-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block bg-festival-yellow text-festival-navy border border-festival-navy font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                Dokumentasi &amp; Vibe
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-festival-navy">
                Momen Seru Wheatopia
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Culinary', 'Run', 'Stage'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border-2 transition-all ${galleryFilter === cat
                    ? 'bg-festival-navy text-festival-yellow border-festival-navy shadow-sm'
                    : 'bg-white text-festival-navy border-festival-navy/20 hover:border-festival-navy'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <AnimatePresence>
              {filteredGallery.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setLightboxItem(item)}
                  className={`group relative rounded-3xl overflow-hidden border-2 border-festival-navy bg-white cursor-pointer shadow-festival ${galleryFilter === 'All' ? item.spanClass : 'md:col-span-4 aspect-[4/3]'
                    }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-festival-navy/90 via-festival-navy/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-festival-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="inline-block bg-festival-yellow text-festival-navy text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="font-display text-xl leading-snug">{item.title}</h3>
                    <p className="text-xs text-white/80 mt-1 line-clamp-2">{item.caption}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          7. VISITOR INFO + PARTNERS + FAQ
      ========================================================= */}
      <section className="py-16 bg-white border-y-2 border-festival-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VISITOR_INFOS.map((info) => (
              <div
                key={info.title}
                className={`${info.color} rounded-3xl p-5 flex flex-col justify-between gap-2`}
              >
                <p className="text-[11px] font-mono uppercase tracking-wider opacity-80 font-bold">
                  {info.title}
                </p>
                <h3 className="font-display text-xl leading-tight">{info.detail}</h3>
                <p className="text-xs opacity-90 leading-relaxed">{info.sub}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 text-center space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-festival-muted font-bold">
              Didukung Oleh Official Partners
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {PARTNERS.map((partner) => (
                <span
                  key={partner}
                  className="px-4 py-2 rounded-full bg-festival-cream border border-festival-navy/20 text-xs sm:text-sm font-bold text-festival-navy"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-festival-cream-warm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 space-y-2">
            <span className="inline-block bg-festival-orange text-white font-mono text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
              Tanya Jawab
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-festival-navy">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border-2 border-festival-navy rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-festival-navy hover:bg-festival-cream transition-colors"
                  >
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-festival-orange transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm text-festival-muted leading-relaxed border-t border-festival-navy/10 pt-3">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          MODALS: ACTIVITY DETAIL & GALLERY LIGHTBOX
      ========================================================= */}
      <AnimatePresence>
        {selectedActivity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedActivity(null)}
              className="fixed inset-0 bg-festival-navy/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="relative z-10 w-full max-w-xl bg-festival-cream border-2 border-festival-navy rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_#FACC15]"
            >
              <div className="relative h-56">
                <img
                  src={selectedActivity.image}
                  alt={selectedActivity.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedActivity(null)}
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-festival-navy text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="absolute bottom-3.5 left-4 bg-festival-yellow text-festival-navy border border-festival-navy text-xs font-mono font-bold px-3 py-1 rounded-full">
                  {selectedActivity.badge}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-xs font-mono text-festival-orange font-bold uppercase">
                    {selectedActivity.zone} • {selectedActivity.time}
                  </p>
                  <h3 className="font-display text-3xl text-festival-navy mt-1">
                    {selectedActivity.title}
                  </h3>
                </div>
                <p className="text-sm text-festival-muted leading-relaxed">
                  {selectedActivity.fullDesc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedActivity.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 bg-white border border-festival-navy/20 rounded-xl px-3 py-1.5 text-xs font-bold text-festival-navy"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-festival-orange" />
                      {h}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(null)}
                    className="px-4 py-2.5 rounded-xl border-2 border-festival-navy text-xs font-bold text-festival-navy"
                  >
                    Tutup
                  </button>
                  {selectedActivity.isRunHighlight && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedActivity(null);
                        handleJoinRun('5k');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-festival-orange text-white border-2 border-festival-navy text-xs font-bold shadow-sticker"
                    >
                      Daftar Sriboga Run →
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxItem && (
          <div
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-festival-navy/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden border-2 border-festival-yellow"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-festival-navy text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full max-h-[70vh] object-cover"
              />
              <div className="p-5 bg-festival-cream">
                <span className="text-[11px] font-mono uppercase font-bold text-festival-orange">
                  {lightboxItem.category}
                </span>
                <h3 className="font-display text-2xl text-festival-navy">{lightboxItem.title}</h3>
                <p className="text-sm text-festival-muted mt-1">{lightboxItem.caption}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
