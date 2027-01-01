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
  CheckCircle2,
  ChevronDown,
  Clock,
  Music,
  Sparkles,
  X,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  FESTIVAL_ACTIVITIES,
  FESTIVAL_ENTRY_TICKETS,
  FESTIVAL_INFO,
  OVERVIEW_STATS,
  PARTNERS,
  RUN_PRIZES,
  TICKET_CATEGORIES,
  VISITOR_INFOS,
  formatIDR,
} from '../data/festivalData';
import { useAuth } from '../context/AuthContext';
import { useTicketing } from '../context/TicketingContext';
import CountdownTimer from '../components/CountdownTimer';
import {
  MascotSticker,
  WheatopiaPills,
  WheatopiaStamp,
} from '../components/FloatingStickers';

const MARQUEE_ITEMS = [
  'SAM POO KONG SEMARANG • 29–30 MEI 2027',
  '8 TENANT MAKANAN, MINUMAN & BRAND KOLABORASI',
  'BAKING DEMO BY CHEF ACHEN & TINTIN REYNER',
  'SPECIAL SURPRISE GUEST STARS • STAY TUNED!',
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
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const [selectedActivity, setSelectedActivity] = useState(null);
  const [activeRunTab, setActiveRunTab] = useState('10k');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [heroEmblemFallback, setHeroEmblemFallback] = useState(false);
  const [guestStarFallback, setGuestStarFallback] = useState(false);
  const [runLogoFallback, setRunLogoFallback] = useState(false);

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

  return (
    <main className="overflow-x-hidden bg-festival-cream">
      {/* =========================================================
          1. HERO SECTION — CLEAN CENTERED WHEATOPIA STAGE
      ========================================================= */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-between pt-24 pb-0 bg-wheatopia-blue text-white overflow-hidden"
      >
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
          <img
            src="./images/theme/stage-wheatopia.jpg"
            alt="Latar panggung The World of Wheatopia Sriboga Festival 2027"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-[radial-gradient(117%_194%_at_100%_0%,rgba(250,204,21,0.22),transparent_48%),linear-gradient(90deg,rgba(6,32,92,0.9),rgba(0,65,194,0.65)_50%,rgba(11,87,232,0.35))]" />
        </motion.div>

        <div className="relative z-10 max-w-[1264px] mx-auto w-full px-4 sm:px-6 my-auto py-8 sm:py-12 flex flex-col items-center text-center gap-4">
          {/* Top Arc Category Pills */}
          <WheatopiaPills arc className="mb-2 sm:mb-4" />

          {/* Centered Emblem Flanked by Mascots */}
          <div className="relative w-full max-w-6xl mx-auto flex items-center justify-center">
            <MascotSticker
              pose="welcome"
              className="hidden md:block absolute left-[calc(50%-50vw+1vw)] bottom-[-15vw] z-20"
              imgClassName="w-[clamp(140px,21vw,400px)] max-w-none h-auto"
              delay={0.1}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65 }}
              className="w-full max-w-[760px] flex items-center justify-center"
            >
              {!heroEmblemFallback ? (
                <img
                  src="./images/theme/hero-emblem.png"
                  onError={() => setHeroEmblemFallback(true)}
                  alt="Sriboga Festival 2027 — The World of Wheatopia"
                  className="w-full md:w-[44vw] max-w-[760px] h-auto object-contain drop-shadow-[0_14px_28px_rgba(6,32,92,0.5)]"
                />
              ) : (
                <div className="w-full max-w-xl rounded-3xl overflow-hidden border-4 border-white/80 shadow-2xl bg-wheatopia-royal">
                  <img
                    src="./images/theme/key-visual-2027.jpg"
                    alt="Key Visual Resmi Sriboga Festival 2027 — The World of Wheatopia"
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}
            </motion.div>

            <MascotSticker
              pose="run"
              className="hidden md:block absolute right-[calc(50%-50vw+2vw)] bottom-[-15vw] z-20"
              imgClassName="w-[clamp(140px,21vw,400px)] max-w-none h-auto"
              delay={0.45}
            />
          </div>

          {/* Centered Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="flex flex-col items-center gap-10 pt-1"
          >
            <button
              type="button"
              onClick={() => handleJoinRun('5k')}
              className="inline-flex items-center gap-2.5 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm sm:text-base px-8 py-3.5 rounded-2xl border-2 border-white shadow-[4px_4px_0_#FACC15] transition-all hover:scale-105 active:scale-95"
            >
              <span>Join Sriboga Run</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('#overview')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-festival-yellow transition-colors"
            >
              <span>Explore Festival</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>

        {/* Checkered Strip + Golden Marquee */}
        <div className="relative z-20">
          <div className="h-4 pattern-checker bg-white border-t-2 border-festival-navy" />
          <div className="bg-festival-yellow text-festival-navy border-y-2 border-festival-navy py-3.5 overflow-hidden">
            <div className="flex whitespace-nowrap animate-marquee">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-4 mx-4 font-display text-xs sm:text-sm tracking-wide uppercase"
                >
                  <span>{item}</span>
                  <Sparkles className="w-3.5 h-3.5 text-wheatopia-blue shrink-0" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. FESTIVAL OVERVIEW + TIKET MASUK FESTIVAL
      ========================================================= */}
      <section id="overview" className="py-16 sm:py-24 bg-festival-cream pattern-dots overflow-hidden">
        <div className="max-w-[1264px] mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Visual */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative">
                <div className="absolute -top-3 -left-3 w-full h-full bg-wheatopia-blue rounded-3xl" />
                <div className="relative rounded-3xl overflow-hidden border-2 border-festival-navy bg-white shadow-festival">
                  <img
                    src="./images/activity-bazaar.jpg"
                    alt="Kemeriahan 8 tenant kuliner Wheatopia"
                    className="w-full h-[320px] sm:h-[380px] object-cover"
                  />
                </div>
                <WheatopiaStamp className="hidden sm:block absolute -top-10 -right-7 z-20" />
                <MascotSticker
                  pose="thumbsup"
                  className="hidden sm:block absolute -bottom-8 -right-4 z-30"
                  imgClassName="w-24 h-auto"
                />
              </div>
            </motion.div>

            {/* Right Narrative & Stats */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-flex items-center bg-blue-100 text-wheatopia-royal rounded-full px-3.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wider">
                Tentang Sriboga Festival
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-festival-navy leading-tight">
                Perayaan Kuliner, Kompetisi, Musik &amp; Lari di Sam Poo Kong
              </h2>

              <p className="text-sm sm:text-base text-festival-muted leading-relaxed">
                Dipersembahkan oleh <strong className="text-festival-navy">{FESTIVAL_INFO.organizer}</strong>,
                Sriboga Festival 2027 hadir di <strong className="text-festival-navy">Klenteng Sam Poo Kong, Jalan Simongan No. 129, Semarang Barat</strong> pada 29–30 Mei 2027. Nikmati 8 tenant kurasi, lomba anak &amp; sempoa, baking demo Celebrity Chef, 6 Guest Stars, serta Sriboga Run 5K &amp; 10K.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                {OVERVIEW_STATS.map((stat) => (
                  <div
                    key={stat.value}
                    className={`${stat.accent} border-2 border-festival-navy rounded-2xl p-3.5 sm:p-4 shadow-[4px_4px_0_#06205C]`}
                  >
                    <p className="font-display text-2xl sm:text-3xl leading-none">{stat.value}</p>
                    <p className="text-[11px] sm:text-xs font-semibold mt-1.5 leading-snug opacity-95">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Festival Entry Tickets Card */}
          <motion.div
            id="festival-tickets"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="scroll-mt-24 bg-white border-2 border-festival-navy rounded-[32px] p-6 sm:p-8 shadow-festival space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-block bg-festival-orange/15 text-festival-orange-dark font-mono text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-1.5">
                  Tiket Masuk Sriboga Festival
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-festival-navy">
                  Pilih Sesi Masuk Area Festival
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('/festival-register')}
                className="inline-flex items-center justify-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-sm transition-all hover:-translate-y-0.5 shrink-0"
              >
                <span>Daftar &amp; Beli Tiket Festival</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Child Free Banner (< 120cm) */}
            <div className="bg-emerald-50 border-2 border-emerald-600 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4">
              <img
                src="./images/tiket-anak-gratis.jpg"
                alt="Tiket Anak Gratis untuk tinggi maksimal 120 cm"
                className="w-full sm:w-56 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1 text-center sm:text-left">
                <p className="font-display text-lg text-emerald-950">
                  Perhatian: Anak Tinggi di Bawah 120 cm GRATIS Masuk!
                </p>
                <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                  Pastikan sebelum membeli tiket: anak dengan tinggi badan maksimal <strong>120 cm</strong> tidak perlu membeli tiket (wajib didampingi orang tua/wali).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FESTIVAL_ENTRY_TICKETS.map((entry) => (
                <div
                  key={entry.id}
                  className={`${entry.accent} border-2 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-3`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20">
                        {entry.badge}
                      </span>
                      <h4 className="font-display text-2xl mt-1.5">{entry.name}</h4>
                      <p className="font-mono text-xs font-semibold mt-1 opacity-90 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{entry.timeWindow}</span>
                      </p>
                    </div>
                    <span className="font-mono font-extrabold text-2xl sm:text-3xl shrink-0">
                      {formatIDR(entry.price)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm opacity-90 leading-relaxed">{entry.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          3. FESTIVAL ACTIVITIES — CLEAN BENTO GRID
      ========================================================= */}
      <section id="activities" className="py-16 sm:py-20 bg-[#EBF3FF] border-y-2 border-festival-navy">
        <div className="max-w-[1264px] mx-auto px-4 sm:px-6">
          <div className="mb-10 space-y-2">
            <span className="inline-block bg-wheatopia-blue/10 text-wheatopia-royal font-mono text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              5 Zona Pengalaman Utama
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-festival-navy">
              Keseruan Sepanjang Akhir Pekan
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {FESTIVAL_ACTIVITIES.map((act, idx) => (
              <motion.article
                key={act.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedActivity(act)}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all flex flex-col justify-between ${act.layoutClass} ${act.themeClass}`}
              >
                {(act.id === 'food-bazaar' || act.id === 'live-entertainment' || act.id === 'sriboga-run') && (
                  <>
                    <img
                      src={act.image}
                      alt={act.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 ${
                        act.id === 'food-bazaar'
                          ? 'bg-gradient-to-t from-festival-navy via-festival-navy/60 to-festival-navy/15'
                          : act.id === 'live-entertainment'
                          ? 'bg-gradient-to-r from-festival-navy/90 via-festival-red/75 to-festival-navy/50'
                          : 'bg-gradient-to-br from-wheatopia-blue/85 via-wheatopia-royal/80 to-festival-navy/90'
                      }`}
                    />
                  </>
                )}

                <div className="relative z-10 p-6 flex flex-col h-full justify-between gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${act.accentBg}`}>
                      {act.badge}
                    </span>

                    {(act.id === 'cooking-baking-demo' || act.id === 'cooking-competition') && (
                      <img
                        src={act.image}
                        alt={act.title}
                        className="w-20 h-14 object-cover rounded-xl border border-festival-navy/20 shadow-sm"
                      />
                    )}
                  </div>

                  <div className="space-y-2 mt-auto">
                    <h3 className="font-display text-2xl leading-tight">{act.title}</h3>
                    <p className="text-xs sm:text-sm opacity-90 leading-relaxed max-w-lg">
                      {act.shortDesc}
                    </p>
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {act.highlights.slice(0, 2).map((h) => (
                          <span
                            key={h}
                            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-black/10 backdrop-blur-sm"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold group-hover:translate-x-1 transition-transform shrink-0">
                        <span>Detail</span>
                        <ArrowRight className="w-3.5 h-3.5" />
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
          4. GUEST STARS (SURPRISE) & VISITOR INFO
      ========================================================= */}
      <section id="guest-stars" className="scroll-mt-24 py-16 sm:py-24 bg-white">
        <div className="max-w-[1264px] mx-auto px-4 sm:px-6 space-y-10">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl text-festival-navy">
              Guest Stars Sriboga Festival
            </h2>
          </div>

          {/* Guest Stars Silhouette Frame Box (supports custom ./images/theme/guest-stars.png) */}
          <div className="bg-[#F4F8FF] border-2 border-festival-navy rounded-3xl p-6 sm:p-10 shadow-[4px_4px_0_#06205C]">
            {!guestStarFallback ? (
              <div className="flex justify-center">
                <img
                  src="./images/theme/guest-stars.png"
                  onError={() => setGuestStarFallback(true)}
                  alt="Surprise Guest Stars Sriboga Festival 2027"
                  className="w-full max-w-3xl max-h-80 object-contain rounded-2xl"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-festival-navy text-festival-yellow flex items-center justify-center">
                  <Music className="w-8 h-8" />
                </div>
                <p className="font-display text-2xl text-festival-navy">
                  Special Surprise Guest Stars
                </p>
                <p className="text-xs font-mono uppercase tracking-widest text-festival-muted font-bold">
                  Lineup Rahasia • Nantikan Kejutannya di Sam Poo Kong!
                </p>
              </div>
            )}
          </div>

          {/* 4 Visitor Info Cards + Partners */}
          <div className="space-y-6 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {VISITOR_INFOS.map((info) => (
                <div
                  key={info.title}
                  className={`${info.color} rounded-3xl p-5 flex flex-col justify-between gap-2`}
                >
                  <p className="text-[10px] font-mono uppercase tracking-wider opacity-80 font-bold">
                    {info.title}
                  </p>
                  <h3 className="font-display text-lg leading-tight">{info.detail}</h3>
                  <p className="text-xs opacity-90 leading-relaxed">{info.sub}</p>
                </div>
              ))}
            </div>

            <div className="text-center space-y-3 pt-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-festival-muted font-bold">
                Didukung Oleh Official Partners
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {PARTNERS.map((partner) => (
                  <span
                    key={partner}
                    className="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-festival-navy shadow-sm"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. SRIBOGA RUN HIGHLIGHT — CLEAN ROYAL BLUE STAGE
      ========================================================= */}
      <section
        id="sriboga-run"
        className="relative py-16 sm:py-24 bg-wheatopia-deep text-white overflow-hidden"
      >
        <img
          src="./images/theme/stage-grid-clean.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-wheatopia-deep/80 via-wheatopia-royal/60 to-wheatopia-deep/90 pointer-events-none" />

        <div className="max-w-[1264px] mx-auto px-4 sm:px-6 relative z-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Sriboga Run Logo + Photo + Countdown */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3">
                {!runLogoFallback ? (
                  <img
                    src="./images/theme/sriboga-run-logo.png"
                    onError={() => setRunLogoFallback(true)}
                    alt="Logo Sriboga Run"
                    className="h-12 sm:h-14 w-auto object-contain"
                  />
                ) : (
                  <span className="font-display text-3xl sm:text-4xl tracking-tight italic">
                    SRIBOGA <span className="text-festival-yellow">RUN</span>
                  </span>
                )}
              </div>

              <div className="relative rounded-3xl overflow-hidden border-2 border-festival-yellow shadow-[8px_8px_0_#F25C05]">
                <img
                  src="./images/sriboga-run.jpg"
                  alt="Pelari Sriboga Run 2027"
                  className="w-full h-[280px] sm:h-[340px] object-cover"
                />
                <div className="absolute top-3.5 left-3.5 bg-festival-yellow text-festival-navy px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider">
                  Flag-Off: Minggu, 30 Mei 2027 • 06.00 WIB
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-festival-navy/90 to-transparent">
                  <p className="font-display text-xl">
                    Lari 5K &amp; 10K + Zumba Party &amp; Inside Flow!
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4">
                <p className="text-[11px] font-mono uppercase tracking-widest text-festival-yellow font-bold mb-2.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Menuju Garis Start Sriboga Run 2027
                </p>
                <CountdownTimer variant="dark" />
              </div>
            </div>

            {/* Right: 5K vs 10K Selector + Mascot */}
            <div className="lg:col-span-6 space-y-5 relative">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="font-display text-3xl sm:text-5xl leading-tight">
                    Taklukkan Rute <span className="text-festival-yellow">5K &amp; 10K</span> di Sriboga Run 2027
                  </h2>
                  <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                    Runner gathering mulai pukul 04.30 WIB dan flag-off pukul 06.00 WIB di Klenteng Sam Poo Kong. Raih podium juara 10K Men/Women, Best Male/Female 5K, hingga Best Costume!
                  </p>
                </div>
                <MascotSticker
                  pose="flag"
                  className="hidden sm:block shrink-0"
                  imgClassName="w-24 h-auto"
                />
              </div>

              {/* Category Toggle Tabs */}
              <div className="grid grid-cols-2 gap-2.5 p-1.5 bg-white/10 rounded-2xl border border-white/15">
                {TICKET_CATEGORIES.map((cat) => {
                  const active = activeRunTab === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveRunTab(cat.id)}
                      className={`py-2.5 px-3.5 rounded-xl text-left transition-all ${
                        active
                          ? 'bg-festival-yellow text-festival-navy shadow-md font-extrabold'
                          : 'text-white/85 hover:text-white font-semibold'
                      }`}
                    >
                      <span className="block font-mono text-[10px] uppercase opacity-75">
                        {cat.distance}
                      </span>
                      <span className="block font-display text-base sm:text-lg leading-tight mt-0.5">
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white text-festival-navy border-2 border-festival-yellow rounded-3xl p-6 shadow-[6px_6px_0_#F25C05] space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <span className="inline-block bg-blue-50 text-wheatopia-royal text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full">
                        {selectedRunTier.badgeText}
                      </span>
                      <h3 className="font-display text-2xl mt-1">{selectedRunTier.name}</h3>
                      <p className="text-xs text-festival-muted">{selectedRunTier.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-mono uppercase text-festival-muted font-bold">
                        Biaya Pendaftaran
                      </p>
                      <p className="font-mono font-extrabold text-2xl sm:text-3xl text-festival-orange">
                        {formatIDR(selectedRunTier.price)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedRunTier.benefits.map((b) => (
                      <div key={b} className="flex items-start gap-2 text-xs font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs font-mono text-festival-muted">
                      Kuota:{' '}
                      <strong className="text-festival-navy">
                        {selectedRunTier.remainingQuota} / {selectedRunTier.totalQuota} slot
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleJoinRun(selectedRunTier.id)}
                      className="inline-flex items-center justify-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      <span>Register Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Podium & Prize Pool Breakdown */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-festival-yellow text-festival-navy flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-white">
                Podium &amp; Total Hadiah Lomba
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {RUN_PRIZES.map((group) => (
                <div
                  key={group.category}
                  className="bg-white text-festival-navy border-2 border-festival-yellow rounded-2xl p-4 sm:p-5 space-y-2.5"
                >
                  <span className="inline-block bg-festival-navy text-festival-yellow font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {group.badge}
                  </span>
                  <h4 className="font-display text-lg">{group.category}</h4>
                  <ul className="space-y-1.5 pt-1 border-t border-slate-100">
                    {group.items.map((it) => (
                      <li key={it.rank} className="flex items-center justify-between text-xs">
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
          6. FAQ — CLEAN ACCORDION
      ========================================================= */}
      <section id="faq" className="py-16 sm:py-20 bg-[#EBF3FF]">
        <div className="max-w-[880px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 space-y-2">
            <span className="inline-block bg-festival-orange text-white font-mono text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              Tanya Jawab
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-festival-navy">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5">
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
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-festival-navy hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-wheatopia-blue transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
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
                        <div className="px-5 pb-4 text-xs sm:text-sm text-festival-muted leading-relaxed border-t border-slate-100 pt-3">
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
          MODAL: ACTIVITY DETAIL & RUNDOWN LENGKAP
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
              className="relative z-10 w-full max-w-xl bg-white border-2 border-festival-navy rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-52">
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
                <span className="absolute bottom-3.5 left-4 bg-festival-yellow text-festival-navy text-xs font-mono font-bold px-3 py-1 rounded-full">
                  {selectedActivity.badge}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-xs font-mono text-wheatopia-blue font-bold uppercase">
                    {selectedActivity.zone} • {selectedActivity.time}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-festival-navy mt-1">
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
                      className="inline-flex items-center gap-1.5 bg-festival-cream border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-festival-navy"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-wheatopia-blue" />
                      {h}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(null)}
                    className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-festival-navy"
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
                      className="px-5 py-2 rounded-xl bg-festival-orange text-white text-xs font-bold"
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

    </main>
  );
}
