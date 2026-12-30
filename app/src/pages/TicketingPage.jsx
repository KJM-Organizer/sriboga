import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Edit3,
  Flag,
  HeartPulse,
  Loader2,
  Lock,
  Minus,
  PartyPopper,
  Plus,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Ticket,
  User,
  Wallet,
} from 'lucide-react';
import {
  FESTIVAL_INFO,
  JERSEY_SIZES,
  PAYMENT_METHODS,
  TICKET_CATEGORIES,
  formatIDR,
} from '../data/festivalData';
import { useAuth } from '../context/AuthContext';
import { useTicketing } from '../context/TicketingContext';
import ETicketCard, { QrCodeSvg } from '../components/ETicketCard';
import { MascotSticker } from '../components/FloatingStickers';

const STEPS = [
  { id: 1, label: 'Pilih Tiket' },
  { id: 2, label: 'Data Peserta' },
  { id: 3, label: 'Ringkasan' },
  { id: 4, label: 'Pembayaran' },
  { id: 5, label: 'E-Ticket' },
];

function isParticipantValid(p) {
  if (!p) return false;
  return (
    p.fullName.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim()) &&
    p.phone.trim().length >= 8 &&
    (p.gender === 'male' || p.gender === 'female') &&
    Boolean(p.dateOfBirth) &&
    p.emergencyContact.trim().length >= 6 &&
    Boolean(p.jerseySize)
  );
}

export default function TicketingPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const {
    categories,
    step,
    setStep,
    ticketQuantities,
    setCategoryQuantity,
    maxQtyPerCategory,
    orderItems,
    quantity,
    participants,
    updateParticipant,
    prefillFirstParticipant,
    agreedTerms,
    setAgreedTerms,
    selectedPaymentId,
    setSelectedPaymentId,
    selectedPaymentMethod,
    subtotal,
    adminFee,
    totalAmount,
    currentOrder,
    completeSimulatedPayment,
  } = useTicketing();

  const [activeParticipantIdx, setActiveParticipantIdx] = useState(0);
  const [formErrors, setFormErrors] = useState('');
  const [step1Error, setStep1Error] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [paymentSecondsLeft, setPaymentSecondsLeft] = useState(15 * 60);

  useEffect(() => {
    if (isAuthenticated && user) {
      prefillFirstParticipant(user);
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (participants.length > 0 && activeParticipantIdx >= participants.length) {
      setActiveParticipantIdx(participants.length - 1);
    }
  }, [participants.length, activeParticipantIdx]);

  useEffect(() => {
    if (step !== 4) return;
    setPaymentSecondsLeft(15 * 60);
    const id = setInterval(() => {
      setPaymentSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [step]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const formatTimer = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCopyAccount = (text) => {
    navigator.clipboard?.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleContinueFromStep1 = () => {
    if (quantity < 1) {
      setStep1Error('Pilih minimal 1 tiket (5K atau 10K) terlebih dahulu untuk melanjutkan.');
      return;
    }
    setStep1Error('');
    setActiveParticipantIdx(0);
    setStep(2);
  };

  const handleContinueFromStep2 = () => {
    const invalidIdx = participants.findIndex((p) => !isParticipantValid(p));
    if (invalidIdx !== -1) {
      const invalidP = participants[invalidIdx];
      setActiveParticipantIdx(invalidIdx);
      setFormErrors(
        `Mohon lengkapi seluruh kolom wajib pada Peserta ${invalidIdx + 1} (${invalidP.distance} — ${invalidP.categoryName}): Nama, Email valid, WhatsApp, No. Identitas/KTP, dan Kontak Darurat.`
      );
      return;
    }
    if (!agreedTerms) {
      setFormErrors('Anda wajib menyetujui Syarat & Ketentuan peserta Sriboga Run 2027.');
      return;
    }
    setFormErrors('');
    setStep(3);
  };

  const handleSimulatePayment = async () => {
    setPaymentError('');
    setIsProcessingPayment(true);
    try {
      await completeSimulatedPayment(user);
    } catch (err) {
      setPaymentError(err.message || 'Gagal menyimpan transaksi ke database.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  // Gate: Require Login before buying ticket
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen pt-28 pb-20 bg-festival-cream pattern-dots flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg w-full bg-white border-2 border-festival-navy rounded-3xl p-8 text-center shadow-[8px_8px_0px_0px_#F25C05] space-y-5"
        >
          <div className="w-16 h-16 rounded-2xl bg-festival-yellow border-2 border-festival-navy mx-auto flex items-center justify-center shadow-sticker">
            <Lock className="w-8 h-8 text-festival-navy" />
          </div>
          <div className="space-y-2">
            <span className="inline-block bg-festival-cream-peach text-festival-orange-deep font-mono text-xs font-bold px-3 py-1 rounded-full">
              Login Diperlukan Saat Pembelian Tiket
            </span>
            <h1 className="font-display text-3xl text-festival-navy">
              Masuk untuk Membeli Tiket Sriboga Run
            </h1>
            <p className="text-sm text-festival-muted leading-relaxed">
              Jelajah halaman utama bebas tanpa akun! Untuk melanjutkan pembelian tiket Sriboga Run 2027, silakan login agar kami dapat menyimpan data peserta &amp; menerbitkan E-Ticket Anda.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-5 py-3 rounded-2xl border-2 border-festival-navy text-sm font-bold text-festival-navy hover:bg-festival-cream"
            >
              ← Kembali ke Festival
            </button>
            <button
              type="button"
              onClick={openAuthModal}
              className="px-6 py-3 rounded-2xl bg-festival-orange hover:bg-festival-orange-dark text-white border-2 border-festival-navy text-sm font-extrabold shadow-sticker"
            >
              Masuk / Daftar Cepat
            </button>
          </div>
        </motion.div>
      </main>
    );
  }

  const activeParticipant = participants[activeParticipantIdx] || participants[0];
  const progressPercent = ((step - 1) / (STEPS.length - 1)) * 100;
  const isActive10k = activeParticipant?.categoryId === '10k';

  return (
    <main className="min-h-screen pt-24 pb-20 bg-festival-cream pattern-dots">
      {/* Top Wheatopia Blue Event Strip */}
      <section className="relative bg-wheatopia-deep text-white py-8 border-b-4 border-festival-yellow overflow-hidden no-print">
        <img
          src="./images/theme/stage-grid-clean.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <MascotSticker
                pose="flag"
                className="hidden sm:block shrink-0"
                imgClassName="w-20 h-auto"
              />
              <div>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-festival-yellow hover:underline mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Kembali ke Sriboga Festival</span>
              </button>
              <h1 className="font-display text-3xl sm:text-4xl">
                Sriboga Run 2027 — Ticketing &amp; Registration
              </h1>
              <p className="text-xs sm:text-sm text-white/75 mt-1">
                {FESTIVAL_INFO.runDateLabel} • {FESTIVAL_INFO.venue}, {FESTIVAL_INFO.address} • Akun aktif:{' '}
                <strong className="text-festival-yellow">{user.name}</strong>
              </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-2xl px-4 py-2.5 text-xs self-start">
              <Sparkles className="w-4 h-4 text-festival-yellow shrink-0" />
              <span>Simulasi Ticketing Prototype (Tanpa Transaksi Nyata)</span>
            </div>
          </div>

          {/* 5-Stage Animated Progress Bar */}
          <div className="space-y-3">
            <div className="h-2 bg-white/15 rounded-full overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-festival-yellow to-festival-orange rounded-full"
              />
            </div>

            <div className="grid grid-cols-5 gap-2">
              {STEPS.map((s) => {
                const isDone = step > s.id;
                const isActive = step === s.id;
                return (
                  <div
                    key={s.id}
                    className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-bold transition-colors ${
                      isActive
                        ? 'bg-festival-orange text-white'
                        : isDone
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        : 'bg-white/5 text-white/50'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-mono shrink-0 ${
                        isActive
                          ? 'bg-festival-yellow text-festival-navy'
                          : isDone
                          ? 'bg-emerald-400 text-festival-navy'
                          : 'bg-white/15 text-white'
                      }`}
                    >
                      {isDone ? <Check className="w-3 h-3" /> : s.id}
                    </span>
                    <span className="truncate hidden sm:inline">{s.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Order Summary */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Step Content */}
          <div className={step === 5 ? 'lg:col-span-12' : 'lg:col-span-8'}>
            <AnimatePresence mode="wait">
              {/* =================================================
                  STEP 1: MULTI-CATEGORY TICKET SELECTION (5K & 10K)
              ================================================= */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div className="space-y-1">
                      <h2 className="font-display text-3xl text-festival-navy">
                        1. Pilih Race Pass Sriboga Run
                      </h2>
                      <p className="text-sm text-festival-muted">
                        Atur jumlah tiket langsung di setiap kategori. Kamu bisa memesan <strong>5K dan 10K sekaligus</strong> dalam 1 order!
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-festival-yellow text-festival-navy border-2 border-festival-navy rounded-full px-3.5 py-1 text-xs font-extrabold">
                      <Sparkles className="w-3.5 h-3.5" />
                      Bisa Mix 5K + 10K
                    </span>
                  </div>

                  {/* Benefit Free Akses Festival Minggu */}
                  <div className="bg-emerald-50 border-2 border-emerald-600 rounded-2xl px-4 py-3 text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Benefit Khusus Peserta Sriboga Run (Hari Minggu):</strong> Setiap peserta yang terdaftar &amp; membeli tiket Sriboga Run 5K atau 10K mendapatkan{' '}
                      <strong className="underline">GRATIS akses masuk Sriboga Festival</strong> di hari Minggu, selama tidak keluar dari area lokasi setelah selesai berlari!
                    </div>
                  </div>

                  {/* Race Pass Cards with per-category quantity controls */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {(categories || TICKET_CATEGORIES).map((cat) => {
                      const catQty = ticketQuantities[cat.id] || 0;
                      const isSelected = catQty > 0;
                      const quotaPct = Math.round((cat.remainingQuota / cat.totalQuota) * 100);
                      return (
                        <motion.div
                          key={cat.id}
                          whileHover={{ y: -3 }}
                          className={`relative rounded-3xl border-2 transition-all overflow-hidden flex flex-col justify-between ${
                            isSelected
                              ? 'border-festival-navy bg-white shadow-[7px_7px_0px_0px_#F25C05] ring-4 ring-festival-orange/20'
                              : 'border-festival-navy/25 bg-white/95 hover:border-festival-navy'
                          }`}
                        >
                          {/* Pass Header */}
                          <div
                            className={`px-5 py-4 text-white flex items-center justify-between ${
                              cat.id === '10k' ? 'bg-festival-navy' : 'bg-festival-orange'
                            }`}
                          >
                            <div>
                              <span className="font-mono text-[10px] uppercase tracking-widest bg-festival-yellow text-festival-navy font-bold px-2.5 py-0.5 rounded-full">
                                {cat.badgeText}
                              </span>
                              <h3 className="font-display text-2xl mt-1.5">{cat.name}</h3>
                            </div>
                            <div className="text-right">
                              <span className="font-display text-3xl leading-none block">
                                {cat.distance}
                              </span>
                              <span className="text-[11px] font-mono opacity-80">
                                {cat.flagOff}
                              </span>
                            </div>
                          </div>

                          {/* Perforated Divider */}
                          <div className="relative h-4 bg-white flex items-center">
                            <div className="w-4 h-4 rounded-full bg-festival-cream border-r-2 border-festival-navy/25 -ml-2" />
                            <div className="flex-1 border-t-2 border-dashed border-festival-navy/20 mx-1" />
                            <div className="w-4 h-4 rounded-full bg-festival-cream border-l-2 border-festival-navy/25 -mr-2" />
                          </div>

                          {/* Body */}
                          <div className="p-5 pt-2 space-y-4 flex-1 flex flex-col justify-between">
                            <div className="space-y-3">
                              <p className="text-xs text-festival-muted">{cat.subtitle}</p>
                              <div className="flex items-baseline justify-between">
                                <span className="font-mono font-extrabold text-2xl text-festival-navy">
                                  {formatIDR(cat.price)}
                                </span>
                                <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                                  {cat.status}
                                </span>
                              </div>

                              {/* Quota bar */}
                              <div className="space-y-1">
                                <div className="flex justify-between text-[11px] font-mono text-festival-muted">
                                  <span>Kuota Tersedia</span>
                                  <strong className="text-festival-navy">
                                    {cat.remainingQuota} / {cat.totalQuota}
                                  </strong>
                                </div>
                                <div className="h-2 bg-festival-cream-warm rounded-full overflow-hidden">
                                  <div
                                    style={{ width: `${quotaPct}%` }}
                                    className={`h-full rounded-full ${
                                      cat.id === '10k' ? 'bg-festival-orange' : 'bg-emerald-500'
                                    }`}
                                  />
                                </div>
                              </div>

                              <ul className="space-y-1.5 pt-1">
                                {cat.benefits.map((b) => (
                                  <li key={b} className="flex items-start gap-2 text-xs text-festival-navy">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-festival-orange shrink-0 mt-0.5" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Per-Card Quantity Stepper */}
                            <div className="pt-3 border-t border-festival-navy/10 flex items-center justify-between gap-3">
                              <div>
                                <p className="text-xs font-extrabold text-festival-navy">
                                  Jumlah Tiket {cat.distance}
                                </p>
                                <p className="text-[11px] text-festival-muted">
                                  {catQty > 0 ? `${catQty} × ${formatIDR(cat.price)}` : 'Maks. 5 tiket'}
                                </p>
                              </div>

                              <div className="inline-flex items-center gap-2 bg-festival-cream border-2 border-festival-navy rounded-2xl p-1">
                                <button
                                  type="button"
                                  aria-label={`Kurangi tiket ${cat.distance}`}
                                  onClick={() => {
                                    setStep1Error('');
                                    setCategoryQuantity(cat.id, catQty - 1, user);
                                  }}
                                  disabled={catQty <= 0}
                                  className="w-8 h-8 rounded-xl bg-white border border-festival-navy/20 flex items-center justify-center disabled:opacity-40 hover:bg-festival-yellow transition-colors"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="font-mono font-extrabold text-base w-7 text-center">
                                  {catQty}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Tambah tiket ${cat.distance}`}
                                  onClick={() => {
                                    setStep1Error('');
                                    setCategoryQuantity(cat.id, catQty + 1, user);
                                  }}
                                  disabled={catQty >= maxQtyPerCategory}
                                  className="w-8 h-8 rounded-xl bg-white border border-festival-navy/20 flex items-center justify-center disabled:opacity-40 hover:bg-festival-yellow transition-colors"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {step1Error && (
                    <div className="bg-red-50 border-2 border-festival-red text-festival-red rounded-2xl px-4 py-3 text-xs font-bold">
                      {step1Error}
                    </div>
                  )}

                  {/* Combined Selection Action Bar */}
                  <div className="bg-white border-2 border-festival-navy rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-festival">
                    <div className="space-y-1.5">
                      <h4 className="font-display text-xl text-festival-navy">
                        Total Tiket Dipilih: {quantity} Peserta
                      </h4>
                      {orderItems.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {orderItems.map((item) => (
                            <span
                              key={item.category.id}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                                item.category.id === '10k'
                                  ? 'bg-festival-navy text-festival-yellow border-festival-navy'
                                  : 'bg-festival-orange text-white border-festival-navy'
                              }`}
                            >
                              <span>{item.qty}× {item.category.distance}</span>
                              <span>({formatIDR(item.lineSubtotal)})</span>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-festival-red font-semibold">
                          Belum ada tiket dipilih. Tambahkan minimal 1 tiket 5K atau 10K di atas.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleContinueFromStep1}
                      className="inline-flex items-center justify-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-transform hover:-translate-y-0.5 shrink-0"
                    >
                      <span>Continue ({quantity} Peserta)</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* =================================================
                  STEP 2: REGISTRATION FORM (WITH EXPLICIT 5K / 10K BADGE)
              ================================================= */}
              {step === 2 && activeParticipant && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-3xl text-festival-navy">
                        2. Data Peserta Sriboga Run
                      </h2>
                      <p className="text-sm text-festival-muted">
                        Periksa label kategori (<strong className="text-festival-orange">5K</strong> atau{' '}
                        <strong className="text-festival-navy">10K</strong>) pada setiap tab &amp; banner form saat mengisi data peserta.
                      </p>
                    </div>
                    <span className="bg-festival-yellow text-festival-navy border-2 border-festival-navy rounded-full px-3.5 py-1 text-xs font-mono font-bold">
                      {participants.filter(isParticipantValid).length} / {participants.length} Peserta Lengkap
                    </span>
                  </div>

                  {/* Multi-participant Selector Tabs with Explicit Category Labels */}
                  <div className="flex flex-wrap gap-2.5">
                    {participants.map((p, idx) => {
                      const valid = isParticipantValid(p);
                      const active = activeParticipantIdx === idx;
                      const is10kSlot = p.categoryId === '10k';
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActiveParticipantIdx(idx)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border-2 text-xs font-bold transition-all ${
                            active
                              ? is10kSlot
                                ? 'bg-festival-navy text-white border-festival-navy shadow-sticker-orange'
                                : 'bg-festival-orange text-white border-festival-navy shadow-sticker'
                              : 'bg-white text-festival-navy border-festival-navy/25 hover:border-festival-navy'
                          }`}
                        >
                          <User className="w-3.5 h-3.5 shrink-0" />
                          <span>Peserta {idx + 1}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-extrabold ${
                              active
                                ? 'bg-festival-yellow text-festival-navy'
                                : is10kSlot
                                ? 'bg-festival-navy text-festival-yellow'
                                : 'bg-festival-orange text-white'
                            }`}
                          >
                            {p.distance} #{p.categorySlotNumber}
                          </span>
                          {valid && (
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                active ? 'text-emerald-300' : 'text-emerald-600'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Form Card with Prominent Category Context Banner */}
                  <div className="bg-white border-2 border-festival-navy rounded-3xl overflow-hidden shadow-festival">
                    {/* EXPLICIT CATEGORY HEADER BANNER */}
                    <div
                      className={`px-6 py-4 text-white flex flex-wrap items-center justify-between gap-3 border-b-2 border-festival-navy ${
                        isActive10k
                          ? 'bg-gradient-to-r from-festival-navy to-slate-800'
                          : 'bg-gradient-to-r from-festival-orange to-festival-red'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-festival-yellow text-festival-navy border-2 border-festival-navy flex items-center justify-center font-display text-lg shrink-0">
                          {activeParticipant.distance}
                        </div>
                        <div>
                          <p className="text-[11px] font-mono uppercase tracking-widest text-festival-yellow font-bold flex items-center gap-1.5">
                            <Flag className="w-3.5 h-3.5" />
                            Sedang Mengisi Data Peserta #{activeParticipantIdx + 1}
                          </p>
                          <h3 className="font-display text-xl sm:text-2xl leading-tight">
                            Kategori {activeParticipant.categoryName} (Slot {activeParticipant.distance} #{activeParticipant.categorySlotNumber})
                          </h3>
                        </div>
                      </div>

                      <span className="bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-mono font-bold">
                        Flag-Off 06.00 WIB • {activeParticipant.distance}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-6">
                      {/* Sub-section A: Identity */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-festival-navy/10 pb-3">
                          <div className="flex items-center gap-2.5">
                            <span className="w-7 h-7 rounded-lg bg-festival-orange text-white font-mono text-xs font-bold flex items-center justify-center">
                              A
                            </span>
                            <h4 className="font-display text-xl text-festival-navy">
                              Identitas Peserta {activeParticipantIdx + 1} ({activeParticipant.distance})
                            </h4>
                          </div>
                          {isParticipantValid(activeParticipant) && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Data Lengkap
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-festival-navy mb-1.5">
                              Nama Lengkap (Sesuai KTP/ID) *
                            </label>
                            <input
                              type="text"
                              value={activeParticipant.fullName}
                              onChange={(e) =>
                                updateParticipant(activeParticipantIdx, 'fullName', e.target.value)
                              }
                              placeholder={`Nama peserta kategori ${activeParticipant.distance}`}
                              className="w-full px-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-festival-navy mb-1.5">
                              Email Peserta *
                            </label>
                            <input
                              type="email"
                              value={activeParticipant.email}
                              onChange={(e) =>
                                updateParticipant(activeParticipantIdx, 'email', e.target.value)
                              }
                              placeholder="peserta@email.com"
                              className="w-full px-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-festival-navy mb-1.5">
                              Nomor WhatsApp *
                            </label>
                            <input
                              type="tel"
                              value={activeParticipant.phone}
                              onChange={(e) =>
                                updateParticipant(activeParticipantIdx, 'phone', e.target.value)
                              }
                              placeholder="0812xxxxxxxx"
                              className="w-full px-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-festival-navy mb-1.5">
                              Jenis Kelamin *
                            </label>
                            <select
                              value={activeParticipant.gender || 'male'}
                              onChange={(e) =>
                                updateParticipant(activeParticipantIdx, 'gender', e.target.value)
                              }
                              className="w-full px-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium bg-white"
                            >
                              <option value="male">Laki-laki (Male)</option>
                              <option value="female">Perempuan (Female)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-festival-navy mb-1.5">
                              Tanggal Lahir *
                            </label>
                            <input
                              type="date"
                              value={activeParticipant.dateOfBirth || '1998-01-01'}
                              onChange={(e) =>
                                updateParticipant(
                                  activeParticipantIdx,
                                  'dateOfBirth',
                                  e.target.value
                                )
                              }
                              className="w-full px-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-mono"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-bold text-festival-navy mb-1.5">
                              NIK / No. Kartu Identitas (Opsional)
                            </label>
                            <input
                              type="text"
                              value={activeParticipant.identityNumber}
                              onChange={(e) =>
                                updateParticipant(
                                  activeParticipantIdx,
                                  'identityNumber',
                                  e.target.value
                                )
                              }
                              placeholder="Contoh: 337401xxxxxxxxxx"
                              className="w-full px-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Sub-section B: Jersey & Safety */}
                      <div className="space-y-4 pt-2">
                        <div className="flex items-center gap-2.5 border-b border-festival-navy/10 pb-3">
                          <span className="w-7 h-7 rounded-lg bg-festival-yellow text-festival-navy font-mono text-xs font-bold flex items-center justify-center border border-festival-navy">
                            B
                          </span>
                          <h4 className="font-display text-xl text-festival-navy">
                            Ukuran Jersey ({activeParticipant.distance}) &amp; Kontak Darurat
                          </h4>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-festival-navy mb-2">
                            Pilih Ukuran Jersey Resmi {activeParticipant.distance} *
                          </label>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                            {JERSEY_SIZES.map((sz) => {
                              const selected = activeParticipant.jerseySize === sz;
                              return (
                                <button
                                  key={sz}
                                  type="button"
                                  onClick={() =>
                                    updateParticipant(activeParticipantIdx, 'jerseySize', sz)
                                  }
                                  className={`py-2.5 rounded-xl font-mono font-bold text-sm border-2 transition-all ${
                                    selected
                                      ? 'bg-festival-orange text-white border-festival-navy shadow-sm scale-105'
                                      : 'bg-festival-cream text-festival-navy border-festival-navy/20 hover:border-festival-navy'
                                  }`}
                                >
                                  {sz}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-festival-navy mb-1.5">
                              Nomor Kontak Darurat (Keluarga/Teman) *
                            </label>
                            <input
                              type="tel"
                              value={activeParticipant.emergencyContact}
                              onChange={(e) =>
                                updateParticipant(
                                  activeParticipantIdx,
                                  'emergencyContact',
                                  e.target.value
                                )
                              }
                              placeholder="0813xxxxxxxx"
                              className="w-full px-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-festival-navy mb-1.5 flex items-center gap-1.5">
                              <HeartPulse className="w-3.5 h-3.5 text-festival-red" />
                              <span>Catatan Medis / Alergi (Opsional)</span>
                            </label>
                            <input
                              type="text"
                              value={activeParticipant.medicalNote}
                              onChange={(e) =>
                                updateParticipant(
                                  activeParticipantIdx,
                                  'medicalNote',
                                  e.target.value
                                )
                              }
                              placeholder="Contoh: Asma ringan / Tidak ada"
                              className="w-full px-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Terms */}
                      <label className="flex items-start gap-3 bg-festival-cream-warm rounded-2xl p-4 border border-festival-navy/15 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={agreedTerms}
                          onChange={(e) => setAgreedTerms(e.target.checked)}
                          className="mt-1 w-4 h-4 rounded text-festival-orange focus:ring-festival-orange"
                        />
                        <span className="text-xs text-festival-navy leading-relaxed">
                          Saya menyatakan seluruh peserta berada dalam kondisi sehat jasmani untuk mengikuti Sriboga Run 2027, menyetujui Syarat &amp; Ketentuan lomba, serta memahami bahwa transaksi ini adalah simulasi prototype.
                        </span>
                      </label>

                      {formErrors && (
                        <div className="bg-red-50 border-2 border-festival-red text-festival-red rounded-2xl px-4 py-3 text-xs font-bold">
                          {formErrors}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-festival-navy text-sm font-bold text-festival-navy hover:bg-festival-cream"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Ubah Pilihan Tiket</span>
                        </button>

                        <div className="flex flex-wrap items-center gap-3">
                          {participants.length > 1 &&
                            activeParticipantIdx < participants.length - 1 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setFormErrors('');
                                  setActiveParticipantIdx(activeParticipantIdx + 1);
                                }}
                                className="inline-flex items-center gap-2 bg-festival-yellow hover:bg-amber-300 text-festival-navy font-extrabold text-sm px-5 py-3.5 rounded-2xl border-2 border-festival-navy transition-colors"
                              >
                                <span>
                                  Isi Peserta {activeParticipantIdx + 2} (
                                  {participants[activeParticipantIdx + 1].distance})
                                </span>
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            )}

                          <button
                            type="button"
                            onClick={handleContinueFromStep2}
                            className="inline-flex items-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-transform hover:-translate-y-0.5"
                          >
                            <span>Lihat Ringkasan Pesanan</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* =================================================
                  STEP 3: ORDER SUMMARY
              ================================================= */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-3xl text-festival-navy">
                      3. Ringkasan Pesanan
                    </h2>
                    <p className="text-sm text-festival-muted">
                      Periksa kembali kategori tiket, daftar peserta, dan total pembayaran sebelum lanjut membayar.
                    </p>
                  </div>

                  <div className="bg-white border-2 border-festival-navy rounded-3xl p-6 space-y-5 shadow-festival">
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-festival-navy/10">
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-mono uppercase text-festival-orange font-bold">
                          Tiket Terpilih ({quantity} Peserta)
                        </span>
                        <div className="space-y-1">
                          {orderItems.map((item) => (
                            <h3 key={item.category.id} className="font-display text-xl sm:text-2xl text-festival-navy">
                              {item.category.name} × {item.qty} Tiket{' '}
                              <span className="font-mono text-sm text-festival-orange">
                                ({formatIDR(item.lineSubtotal)})
                              </span>
                            </h3>
                          ))}
                        </div>
                        <p className="text-xs text-festival-muted">
                          {FESTIVAL_INFO.runDateLabel} • {FESTIVAL_INFO.venue}, {FESTIVAL_INFO.address}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-festival-orange hover:underline"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Ubah Pilihan Tiket</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-festival-navy">
                          Daftar Peserta ({participants.length})
                        </h4>
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-festival-navy hover:text-festival-orange"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Data Peserta</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {participants.map((p, idx) => (
                          <div
                            key={p.id}
                            className="bg-festival-cream-warm rounded-2xl p-4 border border-festival-navy/15 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-[10px] font-mono font-extrabold px-2.5 py-0.5 rounded-full ${
                                  p.categoryId === '10k'
                                    ? 'bg-festival-navy text-festival-yellow'
                                    : 'bg-festival-orange text-white'
                                }`}
                              >
                                PESERTA #{idx + 1} • {p.distance}
                              </span>
                              <span className="bg-white border border-festival-navy/20 text-festival-navy text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                                Jersey {p.jerseySize}
                              </span>
                            </div>
                            <p className="font-bold text-sm text-festival-navy">{p.fullName}</p>
                            <p className="text-xs text-festival-muted">{p.categoryName}</p>
                            <p className="text-xs text-festival-muted">{p.email}</p>
                            <p className="text-xs font-mono text-festival-muted">
                              WA: {p.phone} • ID: {p.identityNumber}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {paymentError && (
                      <div className="bg-red-50 border-2 border-festival-red text-festival-red rounded-2xl px-4 py-3 text-xs font-bold">
                        {paymentError}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-festival-navy/10">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-festival-navy text-sm font-bold text-festival-navy"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Kembali</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="inline-flex items-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-transform hover:-translate-y-0.5"
                      >
                        <span>Lanjut ke Pembayaran</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* =================================================
                  STEP 4: PAYMENT PAGE (SIMULATION)
              ================================================= */}
              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-3xl text-festival-navy">
                        4. Pilih Metode Pembayaran
                      </h2>
                      <p className="text-sm text-festival-muted">
                        Simulasi pembayaran interaktif — tidak ada pemotongan saldo nyata.
                      </p>
                    </div>
                    <div className="bg-amber-100 text-amber-900 border border-amber-300 rounded-full px-4 py-1.5 font-mono text-xs font-bold">
                      Selesaikan dalam {formatTimer(paymentSecondsLeft)}
                    </div>
                  </div>

                  {/* Interactive Payment Method Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {PAYMENT_METHODS.map((pm) => {
                      const active = selectedPaymentId === pm.id;
                      const Icon =
                        pm.id === 'qris'
                          ? QrCode
                          : pm.id === 'va'
                          ? CreditCard
                          : pm.id === 'ewallet'
                          ? Wallet
                          : Building2;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setSelectedPaymentId(pm.id)}
                          className={`text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3.5 ${
                            active
                              ? 'bg-white border-festival-navy shadow-[5px_5px_0px_0px_#F25C05] ring-4 ring-festival-orange/15'
                              : 'bg-white/80 border-festival-navy/20 hover:border-festival-navy'
                          }`}
                        >
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border-2 ${
                              active
                                ? 'bg-festival-orange text-white border-festival-navy'
                                : 'bg-festival-cream text-festival-navy border-festival-navy/15'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-bold text-sm text-festival-navy">{pm.name}</h3>
                              {active && (
                                <CheckCircle2 className="w-4 h-4 text-festival-orange shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-festival-muted mt-0.5">{pm.subtitle}</p>
                            <span className="inline-block mt-2 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-festival-yellow text-festival-navy">
                              {pm.badge}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Payment Detail Panel */}
                  <div className="bg-white border-2 border-festival-navy rounded-3xl p-6 space-y-5 shadow-festival">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      {selectedPaymentMethod.id === 'qris' ? (
                        <div className="shrink-0 text-center space-y-1.5">
                          <QrCodeSvg value={`QRIS-${selectedPaymentMethod.accountValue}-${totalAmount}`} size={140} />
                          <p className="text-[10px] font-mono font-bold text-festival-muted">
                            QRIS SIMULASI
                          </p>
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-festival-navy text-festival-yellow flex items-center justify-center shrink-0">
                          <Smartphone className="w-8 h-8" />
                        </div>
                      )}

                      <div className="flex-1 space-y-2.5 text-center sm:text-left">
                        <p className="text-xs font-mono uppercase font-bold text-festival-orange">
                          {selectedPaymentMethod.accountLabel}
                        </p>
                        <div className="inline-flex items-center gap-2.5 bg-festival-cream-warm border-2 border-festival-navy/20 rounded-xl px-4 py-2">
                          <span className="font-mono font-extrabold text-base sm:text-lg text-festival-navy">
                            {selectedPaymentMethod.accountValue}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyAccount(selectedPaymentMethod.accountValue)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-festival-orange hover:underline"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>{copiedCode ? 'Tersalin!' : 'Salin'}</span>
                          </button>
                        </div>
                        <p className="text-xs text-festival-muted leading-relaxed">
                          {selectedPaymentMethod.instruction}
                        </p>
                      </div>
                    </div>

                    {paymentError && (
                      <div className="bg-red-50 border-2 border-festival-red text-festival-red rounded-2xl px-4 py-3 text-xs font-bold">
                        {paymentError}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-festival-navy/10">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        disabled={isProcessingPayment}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-festival-navy text-sm font-bold text-festival-navy disabled:opacity-50"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Kembali</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleSimulatePayment}
                        disabled={isProcessingPayment}
                        className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-all hover:-translate-y-0.5 disabled:opacity-75"
                      >
                        {isProcessingPayment ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Memverifikasi Pembayaran...</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="w-5 h-5" />
                            <span>Simulasi Bayar Sekarang ({formatIDR(totalAmount)})</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* =================================================
                  STEP 5: PAYMENT SUCCESS & E-TICKET
              ================================================= */}
              {step === 5 && currentOrder && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  {/* Festive Success Banner */}
                  <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-festival-navy text-white rounded-3xl p-7 sm:p-9 border-2 border-festival-navy shadow-[8px_8px_0px_0px_#FACC15] relative overflow-hidden no-print">
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-2.5">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', bounce: 0.5 }}
                          className="inline-flex items-center gap-2 bg-festival-yellow text-festival-navy px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider"
                        >
                          <PartyPopper className="w-4 h-4" />
                          Pembayaran Terkonfirmasi (Simulasi)
                        </motion.div>
                        <h2 className="font-display text-3xl sm:text-5xl">
                          Yeay! E-Ticket Sriboga Run Kamu Siap!
                        </h2>
                        <p className="text-sm text-white/85">
                          Order ID:{' '}
                          <strong className="font-mono text-festival-yellow">
                            {currentOrder.orderId}
                          </strong>{' '}
                          • Metode: <strong>{currentOrder.paymentMethod.name}</strong> • Total:{' '}
                          <strong className="font-mono">{formatIDR(currentOrder.totalAmount)}</strong>
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => navigate('/my-tickets')}
                          className="inline-flex items-center gap-2 bg-white text-festival-navy font-extrabold text-sm px-5 py-3 rounded-2xl border-2 border-festival-navy hover:bg-festival-yellow transition-colors"
                        >
                          <Ticket className="w-4 h-4" />
                          <span>My Tickets</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('/')}
                          className="inline-flex items-center gap-2 bg-festival-orange text-white font-extrabold text-sm px-5 py-3 rounded-2xl border-2 border-white hover:bg-festival-orange-dark transition-colors"
                        >
                          <span>Back to Home</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Issued E-Tickets */}
                  <div className="space-y-6">
                    <h3 className="font-display text-2xl text-festival-navy no-print">
                      E-Ticket Resmi ({currentOrder.tickets.length} Peserta)
                    </h3>
                    {currentOrder.tickets.map((ticket) => (
                      <ETicketCard key={ticket.ticketId} ticket={ticket} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Sticky Order Summary Sidebar (Steps 1–4) */}
          {step < 5 && (
            <aside className="lg:col-span-4 lg:sticky lg:top-24 no-print">
              <div className="bg-white border-2 border-festival-navy rounded-3xl p-6 shadow-festival space-y-5">
                <div className="flex items-center justify-between border-b border-festival-navy/10 pb-3.5">
                  <h3 className="font-display text-2xl text-festival-navy">Order Summary</h3>
                  <span className="bg-festival-cream-peach text-festival-orange-deep text-[11px] font-mono font-bold px-2.5 py-1 rounded-full">
                    Step {step}/4
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  {orderItems.length > 0 ? (
                    orderItems.map((item) => (
                      <div key={item.category.id} className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-bold text-festival-navy">{item.category.name}</p>
                          <p className="text-xs text-festival-muted">
                            {item.qty} × {formatIDR(item.category.price)}
                          </p>
                        </div>
                        <span className="font-mono font-bold text-festival-navy">
                          {formatIDR(item.lineSubtotal)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-festival-muted italic">
                      Belum ada tiket dipilih.
                    </p>
                  )}

                  <div className="flex items-center justify-between text-festival-muted">
                    <span className="text-xs">Biaya Layanan Platform</span>
                    <span className="font-mono text-xs font-bold">{formatIDR(adminFee)}</span>
                  </div>

                  <div className="pt-3 border-t-2 border-dashed border-festival-navy/15 flex items-center justify-between">
                    <span className="font-extrabold text-festival-navy">Total Pembayaran</span>
                    <span className="font-mono font-extrabold text-xl text-festival-orange">
                      {formatIDR(totalAmount)}
                    </span>
                  </div>
                </div>

                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full py-2.5 rounded-xl border border-festival-navy/25 text-xs font-bold text-festival-navy hover:bg-festival-cream transition-colors"
                  >
                    Ubah Pilihan Tiket
                  </button>
                )}

                <div className="bg-festival-cream-warm rounded-2xl p-3.5 text-[11px] text-festival-muted leading-relaxed space-y-1.5">
                  <p>
                    Termasuk Race Pack (Jersey Resmi, Nomor BIB, Medali Finisher &amp; kesempatan meraih podium hingga Rp 4,5 Juta).
                  </p>
                  <p className="text-emerald-800 font-semibold">
                    ✓ Gratis akses Sriboga Festival hari Minggu selama tidak keluar lokasi setelah Run.
                  </p>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </main>
  );
}
