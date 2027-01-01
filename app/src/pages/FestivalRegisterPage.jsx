import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  Loader2,
  Mail,
  MapPin,
  PartyPopper,
  Phone,
  Printer,
  QrCode,
  ShieldCheck,
  Smartphone,
  Ticket,
  User,
  Wallet,
} from 'lucide-react';
import {
  FESTIVAL_ENTRY_TICKETS,
  FESTIVAL_INFO,
  PAYMENT_METHODS,
  formatIDR,
} from '../data/festivalData';
import { QrCodeSvg } from '../components/ETicketCard';
import { MascotSticker } from '../components/FloatingStickers';
import { apiRequest } from '../services/api';

const FESTIVAL_DAYS = [
  { id: '2027-05-29', label: 'Day 1 • Sabtu, 29 Mei 2027', highlight: 'Food Bazaar, Lomba Anak & Sempoa, Chef Demo & Surprise Guest Stars' },
  { id: '2027-05-30', label: 'Day 2 • Minggu, 30 Mei 2027', highlight: 'Sriboga Run 5K & 10K, Zumba, Chef Demo & Surprise Guest Stars' },
];

const FALLBACK_FESTIVAL_CATS = [
  { id: 3, event_date: '2027-05-29', entry_deadline: '16:00:00', name: 'Day 1 (Sabtu) — Early Entry', price: 25000 },
  { id: 4, event_date: '2027-05-29', entry_deadline: null, name: 'Day 1 (Sabtu) — Regular Entry', price: 45000 },
  { id: 5, event_date: '2027-05-30', entry_deadline: '16:00:00', name: 'Day 2 (Minggu) — Early Entry', price: 25000 },
  { id: 6, event_date: '2027-05-30', entry_deadline: null, name: 'Day 2 (Minggu) — Regular Entry', price: 45000 },
];

function formatIndoDateTime(dateObj) {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];
  const hh = String(dateObj.getHours()).padStart(2, '0');
  const mm = String(dateObj.getMinutes()).padStart(2, '0');
  const ss = String(dateObj.getSeconds()).padStart(2, '0');
  return `${days[dateObj.getDay()]}, ${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()} • ${hh}:${mm}:${ss} WIB`;
}

function downloadFestivalPassPng(passData) {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 520;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#06205C';
  ctx.lineWidth = 8;
  ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

  const isEarly = passData.category.id === 'early-entry';
  ctx.fillStyle = isEarly ? '#FACC15' : '#06205C';
  ctx.fillRect(16, 16, canvas.width - 32, 108);

  ctx.fillStyle = isEarly ? '#06205C' : '#FACC15';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('E-TICKET MASUK • SRIBOGA FESTIVAL 2027', 44, 56);

  ctx.fillStyle = isEarly ? '#06205C' : '#FFFFFF';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText(passData.category.name.toUpperCase(), 44, 98);

  ctx.fillStyle = '#334E7B';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('ID UNIK TIKET', 44, 168);
  ctx.fillText('NAMA LENGKAP', 44, 246);
  ctx.fillText('KOTA / NO. WA', 44, 324);
  ctx.fillText('DICETAK PADA', 44, 402);

  ctx.fillStyle = '#0B57E8';
  ctx.font = 'bold 24px monospace';
  ctx.fillText(passData.uniqueId, 44, 198);

  ctx.fillStyle = '#06205C';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(passData.fullName, 44, 278);
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`${passData.city} • ${passData.phone}`, 44, 354);

  ctx.fillStyle = '#0041C2';
  ctx.font = 'bold 17px monospace';
  ctx.fillText(passData.printedAtText, 44, 432);

  ctx.fillStyle = '#334E7B';
  ctx.font = '14px sans-serif';
  ctx.fillText(`${FESTIVAL_INFO.venue} • ${passData.category.timeWindow}`, 44, 474);

  const size = 21;
  const cell = 9;
  const qrX = 710;
  const qrY = 165;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX - 12, qrY - 12, size * cell + 24, size * cell + 24);
  ctx.strokeStyle = '#06205C';
  ctx.lineWidth = 3;
  ctx.strokeRect(qrX - 12, qrY - 12, size * cell + 24, size * cell + 24);

  let hash = 2166136261;
  for (let i = 0; i < passData.uniqueId.length; i += 1) {
    hash ^= passData.uniqueId.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  ctx.fillStyle = '#06205C';
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inTL = r < 7 && c < 7;
      const inTR = r < 7 && c >= size - 7;
      const inBL = r >= size - 7 && c < 7;
      let fill = false;
      if (inTL || inTR || inBL) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        fill = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else if (!(r < 8 && c < 8) && !(r < 8 && c >= size - 8) && !(r >= size - 8 && c < 8)) {
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        fill = (hash >>> 0) % 10 > 4;
      }
      if (fill) ctx.fillRect(qrX + c * cell, qrY + r * cell, cell, cell);
    }
  }

  const link = document.createElement('a');
  link.download = `Festival-Pass-${passData.uniqueId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export default function FestivalRegisterPage() {
  const navigate = useNavigate();

  const [dbCategories, setDbCategories] = useState(FALLBACK_FESTIVAL_CATS);
  const [selectedDay, setSelectedDay] = useState('2027-05-29');
  const [selectedTierType, setSelectedTierType] = useState('early-entry'); // 'early-entry' | 'regular-entry'
  const [step, setStep] = useState('form'); // 'form' | 'payment' | 'success'

  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');

  const [selectedPaymentId, setSelectedPaymentId] = useState('qris');
  const [paymentError, setPaymentError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [issuedPass, setIssuedPass] = useState(null);

  useEffect(() => {
    apiRequest('/ticket-categories?event_type=festival')
      .then((res) => {
        if (Array.isArray(res.categories) && res.categories.length > 0) {
          setDbCategories(res.categories);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const activeDbCategory = useMemo(() => {
    const wantEarly = selectedTierType === 'early-entry';
    return (
      dbCategories.find(
        (c) =>
          c.event_date === selectedDay &&
          (wantEarly ? Boolean(c.entry_deadline) : !c.entry_deadline)
      ) || dbCategories[0]
    );
  }, [dbCategories, selectedDay, selectedTierType]);

  const activeUiMeta = useMemo(() => {
    return (
      FESTIVAL_ENTRY_TICKETS.find((t) => t.id === selectedTierType) || FESTIVAL_ENTRY_TICKETS[0]
    );
  }, [selectedTierType]);

  const activeDayMeta = useMemo(
    () => FESTIVAL_DAYS.find((d) => d.id === selectedDay) || FESTIVAL_DAYS[0],
    [selectedDay]
  );

  const selectedPaymentMethod =
    PAYMENT_METHODS.find((m) => m.id === selectedPaymentId) || PAYMENT_METHODS[0];

  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !city.trim() || !phone.trim() || !email.trim()) {
      setFormError('Mohon lengkapi Nama Lengkap, Kota, Nomor WA, dan Alamat Email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Format alamat email tidak valid.');
      return;
    }
    if (phone.trim().length < 8) {
      setFormError('Mohon masukkan nomor WhatsApp aktif yang valid.');
      return;
    }
    setFormError('');
    setStep('payment');
  };

  const handleConfirmPayment = async () => {
    setPaymentError('');
    setIsProcessing(true);
    try {
      const res = await apiRequest('/festival-entries', {
        method: 'POST',
        body: JSON.stringify({
          full_name: fullName.trim(),
          city: city.trim(),
          phone: phone.trim(),
          email: email.trim().toLowerCase(),
          ticket_category_id: activeDbCategory.id,
          payment_method: selectedPaymentMethod.name,
        }),
      });

      const entry = res.entry;
      const issuedDate = entry.printedAtIso ? new Date(entry.printedAtIso) : new Date();
      setIssuedPass({
        uniqueId: entry.uniqueId,
        fullName: entry.fullName,
        city: entry.city,
        phone: entry.phone,
        email: entry.email,
        category: {
          ...activeUiMeta,
          name: entry.category?.name || activeDbCategory.name,
          price: entry.category?.price ?? activeDbCategory.price,
          timeWindow: entry.category?.timeWindow || activeUiMeta.timeWindow,
        },
        paymentMethod: entry.paymentMethod,
        printedAtIso: issuedDate.toISOString(),
        printedAtText: formatIndoDateTime(issuedDate),
      });
      setStep('success');
    } catch (err) {
      setPaymentError(err.message || 'Gagal menyimpan pendaftaran ke database.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    setFullName('');
    setCity('');
    setPhone('');
    setEmail('');
    setIssuedPass(null);
    setStep('form');
  };

  return (
    <main className="min-h-screen pt-24 pb-20 bg-festival-cream pattern-dots">
      {/* Header Banner */}
      <section className="relative bg-wheatopia-deep text-white py-8 border-b-4 border-festival-yellow overflow-hidden no-print">
        <img
          src="./images/theme/stage-grid-clean.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <MascotSticker pose="jump" className="hidden sm:block shrink-0" imgClassName="w-20 h-auto" />
            <div>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-festival-yellow hover:underline mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Kembali ke Beranda Festival</span>
              </button>
              <h1 className="font-display text-3xl sm:text-4xl">
                Registrasi Tiket Masuk Sriboga Festival 2027
              </h1>
              <p className="text-xs sm:text-sm text-white/75 mt-1">
                {FESTIVAL_INFO.dateLabel} • {FESTIVAL_INFO.venue}, {FESTIVAL_INFO.address}
              </p>
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-2xl px-4 py-2.5 text-xs space-y-0.5 self-start">
            <p className="font-mono text-festival-yellow font-bold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{activeDayMeta.label}</span>
            </p>
            <p className="text-white/85">
              Pilihan: <strong>{activeUiMeta.name}</strong> ({formatIDR(activeDbCategory.price)})
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {step !== 'success' && (
          <div className="space-y-4 no-print">
            <div className="bg-white border-2 border-festival-navy rounded-3xl p-4 sm:p-5 shadow-festival flex flex-col md:flex-row items-center gap-5">
              <img
                src="./images/tiket-anak-gratis.jpg"
                alt="Tiket Anak Gratis untuk tinggi badan maksimal 120 cm"
                className="w-full md:w-80 rounded-2xl object-cover shrink-0"
              />
              <div className="space-y-2 text-center md:text-left">
                <span className="inline-block bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono text-[11px] font-bold uppercase px-3 py-1 rounded-full">
                  Info Penting Sebelum Membeli Tiket
                </span>
                <h2 className="font-display text-2xl text-festival-navy">
                  Anak Tinggi di Bawah 120 cm GRATIS Masuk!
                </h2>
                <p className="text-xs sm:text-sm text-festival-muted leading-relaxed">
                  Anak dengan tinggi badan maksimal <strong>120 cm</strong> tidak perlu membeli tiket masuk (<strong>GRATIS</strong>, wajib didampingi orang tua/wali).
                </p>
                <div className="bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2 text-xs text-festival-navy">
                  <strong>Sudah daftar Sriboga Run hari Minggu?</strong> Peserta Sriboga Run 5K &amp; 10K{' '}
                  <strong className="text-festival-orange">GRATIS akses Sriboga Festival</strong> di hari Minggu selama tidak keluar dari area lokasi setelah lari!
                </div>
              </div>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 'form' && (
            <motion.div
              key="fest-form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
            >
              <form
                onSubmit={handleSubmitForm}
                className="lg:col-span-8 bg-white border-2 border-festival-navy rounded-3xl p-6 sm:p-8 shadow-festival space-y-6"
              >
                <div className="border-b border-festival-navy/10 pb-4">
                  <h2 className="font-display text-2xl sm:text-3xl text-festival-navy">
                    Formulir Daftar Sriboga Festival
                  </h2>
                  <p className="text-xs sm:text-sm text-festival-muted mt-0.5">
                    Pilih hari kunjungan dan jenis tiket masuk (Early Entry 25K atau Regular Entry 45K).
                  </p>
                </div>

                {/* 1. Pilih Hari Kunjungan */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-festival-navy uppercase font-mono">
                    1. Pilih Hari Kunjungan *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FESTIVAL_DAYS.map((day) => {
                      const active = selectedDay === day.id;
                      return (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => setSelectedDay(day.id)}
                          className={`text-left p-4 rounded-2xl border-2 transition-all ${
                            active
                              ? 'bg-wheatopia-blue text-white border-festival-navy shadow-sticker'
                              : 'bg-festival-cream/60 text-festival-navy border-festival-navy/20 hover:border-festival-navy'
                          }`}
                        >
                          <p className="font-display text-lg leading-tight">{day.label}</p>
                          <p className={`text-[11px] mt-1 ${active ? 'text-festival-yellow' : 'text-festival-muted'}`}>
                            {day.highlight}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Pilih Jenis Entry */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-festival-navy uppercase font-mono">
                    2. Pilih Jenis Tiket Masuk *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FESTIVAL_ENTRY_TICKETS.map((tier) => {
                      const active = selectedTierType === tier.id;
                      const isEarly = tier.id === 'early-entry';
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSelectedTierType(tier.id)}
                          className={`text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-2 ${
                            active
                              ? isEarly
                                ? 'bg-festival-yellow text-festival-navy border-festival-navy shadow-sticker'
                                : 'bg-festival-navy text-white border-festival-yellow shadow-sticker'
                              : 'bg-white text-festival-navy border-festival-navy/20 hover:border-festival-navy'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-mono font-bold uppercase opacity-80 block">
                                {tier.badge}
                              </span>
                              <p className="font-display text-xl mt-0.5">{tier.name}</p>
                            </div>
                            <span className="font-mono font-extrabold text-xl">
                              {formatIDR(tier.price)}
                            </span>
                          </div>
                          <p className="text-[11px] opacity-90 flex items-center gap-1.5 font-semibold">
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                            <span>{tier.timeWindow}</span>
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Peringatan Tegas Early Entry */}
                  {selectedTierType === 'early-entry' && (
                    <div className="bg-amber-50 border-2 border-amber-500 text-amber-950 rounded-2xl p-4 flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-xs leading-relaxed">
                        <strong>PERHATIAN EARLY ENTRY (Rp 25.000):</strong> Pemegang tiket Early Entry{' '}
                        <strong>wajib hadir &amp; scan masuk di venue sebelum pukul 16.00 WIB</strong>. Jika datang pukul 16.00 WIB ke atas, tiket otomatis hangus (sistem gate menolak validasi) dan bukan menjadi tanggung jawab panitia.
                      </p>
                    </div>
                  )}
                </div>

                {/* 3. Data Pengunjung */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-festival-navy/10">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-festival-navy mb-1.5">
                      Nama Lengkap *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Masukkan nama lengkap Anda"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-festival-navy mb-1.5">
                      Kota Asal *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Contoh: Semarang"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-festival-navy mb-1.5">
                      Nomor WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0812xxxxxxxx"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-festival-navy mb-1.5">
                      Alamat Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                      />
                    </div>
                  </div>
                </div>

                {formError && (
                  <div className="bg-red-50 border-2 border-festival-red text-festival-red rounded-2xl px-4 py-3 text-xs font-bold">
                    {formError}
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-festival-navy/10">
                  <div>
                    <p className="text-xs text-festival-muted font-semibold">
                      {activeDbCategory.name}
                    </p>
                    <p className="font-mono font-extrabold text-2xl text-festival-orange">
                      {formatIDR(activeDbCategory.price)}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-transform hover:-translate-y-0.5"
                  >
                    <span>Daftar &amp; Bayar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              <aside className="lg:col-span-4 space-y-4">
                <div className="bg-white border-2 border-festival-navy rounded-3xl p-6 shadow-festival space-y-4">
                  <h3 className="font-display text-2xl text-festival-navy">Ketentuan Sesi Masuk</h3>
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded-2xl bg-festival-yellow/35 border border-festival-navy/20">
                      <p className="font-extrabold text-festival-navy">Early Entry — Rp 25.000</p>
                      <p className="text-festival-muted mt-0.5">
                        Wajib scan masuk di gate sebelum 16.00 WIB. Setelah 16.00 WIB tiket hangus.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-festival-navy text-white">
                      <p className="font-extrabold text-festival-yellow">Regular Entry — Rp 45.000</p>
                      <p className="text-white/80 mt-0.5">
                        Berlaku bebas jam kedatangan (10.00 – 22.00 WIB), termasuk konser malam.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-festival-cream border border-festival-navy/15 text-festival-navy">
                      <p className="font-bold">1 QR = 1x Check-In</p>
                      <p className="text-festival-muted mt-0.5">
                        Tiket hanya berlaku sesuai hari pilihan (Sabtu atau Minggu) dan menjadi berstatus <span className="font-mono font-bold">used</span> setelah scan di gate.
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </motion.div>
          )}

          {step === 'payment' && (
            <motion.div
              key="fest-payment"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              <div className="bg-white border-2 border-festival-navy rounded-3xl p-6 sm:p-8 shadow-festival space-y-6">
                <div className="border-b border-festival-navy/10 pb-4">
                  <span className="text-[11px] font-mono font-bold uppercase text-festival-orange">
                    Pembayaran Tiket Masuk Festival
                  </span>
                  <h2 className="font-display text-3xl text-festival-navy">
                    {activeDbCategory.name} — {formatIDR(activeDbCategory.price)}
                  </h2>
                  <p className="text-xs text-festival-muted mt-0.5">
                    Atas nama: <strong>{fullName}</strong> ({city}) • {phone}
                  </p>
                </div>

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
                        className={`text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3 ${
                          active
                            ? 'bg-white border-festival-navy shadow-[4px_4px_0px_0px_#0B57E8] ring-4 ring-wheatopia-blue/15'
                            : 'bg-festival-cream/50 border-festival-navy/20 hover:border-festival-navy'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border-2 ${
                            active
                              ? 'bg-festival-orange text-white border-festival-navy'
                              : 'bg-white text-festival-navy border-festival-navy/15'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-sm text-festival-navy">{pm.name}</p>
                            {active && <CheckCircle2 className="w-4 h-4 text-festival-orange" />}
                          </div>
                          <p className="text-xs text-festival-muted mt-0.5">{pm.subtitle}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-festival-cream-warm border-2 border-festival-navy/15 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-5">
                  {selectedPaymentMethod.id === 'qris' ? (
                    <div className="shrink-0 text-center">
                      <QrCodeSvg value={`FEST-${activeDbCategory.id}-${phone}`} size={126} />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-festival-navy text-festival-yellow flex items-center justify-center shrink-0">
                      <Smartphone className="w-7 h-7" />
                    </div>
                  )}
                  <div className="space-y-2 text-center sm:text-left">
                    <p className="text-xs font-mono font-bold uppercase text-festival-orange">
                      {selectedPaymentMethod.accountLabel}
                    </p>
                    <div className="inline-flex items-center gap-2 bg-white border border-festival-navy/20 rounded-xl px-3.5 py-1.5">
                      <span className="font-mono font-extrabold text-sm sm:text-base text-festival-navy">
                        {selectedPaymentMethod.accountValue}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(selectedPaymentMethod.accountValue)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-festival-orange"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copied ? 'Tersalin!' : 'Salin'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-festival-muted">{selectedPaymentMethod.instruction}</p>
                  </div>
                </div>

                {paymentError && (
                  <div className="bg-red-50 border-2 border-festival-red text-festival-red rounded-2xl px-4 py-3 text-xs font-bold">
                    {paymentError}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    disabled={isProcessing}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-festival-navy text-sm font-bold text-festival-navy"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Ubah Data</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleConfirmPayment}
                    disabled={isProcessing}
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-2xl border-2 border-festival-navy shadow-sticker disabled:opacity-75"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Memproses Pembayaran...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5" />
                        <span>Bayar Sekarang ({formatIDR(activeDbCategory.price)})</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'success' && issuedPass && (
            <motion.div
              key="fest-success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="bg-emerald-600 text-white rounded-3xl p-6 sm:p-8 border-2 border-festival-navy shadow-[6px_6px_0px_0px_#FACC15] flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 bg-festival-yellow text-festival-navy px-3 py-1 rounded-full text-xs font-extrabold uppercase">
                    <PartyPopper className="w-4 h-4" />
                    Pembayaran Berhasil
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl">
                    E-Ticket Sriboga Festival Terbit!
                  </h2>
                  <p className="text-xs sm:text-sm text-white/90">
                    Tunjukkan QR Code di bawah saat memasuki gerbang Klenteng Sam Poo Kong.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-white text-festival-navy font-extrabold text-xs sm:text-sm px-5 py-3 rounded-2xl border-2 border-festival-navy hover:bg-festival-yellow shrink-0"
                >
                  + Daftar Tiket Lain
                </button>
              </div>

              <div className="bg-white border-2 border-festival-navy rounded-3xl overflow-hidden shadow-festival print-only-card">
                <div
                  className={`px-6 py-5 flex flex-wrap items-center justify-between gap-3 ${
                    issuedPass.category.id === 'early-entry'
                      ? 'bg-festival-yellow text-festival-navy'
                      : 'bg-festival-navy text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white rounded-xl p-1.5 border border-festival-navy">
                      <img
                        src="./images/sriboga-logo.png"
                        alt="Sriboga Festival"
                        className="h-7 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest font-bold opacity-80">
                        Official Festival Entry Pass
                      </p>
                      <h3 className="font-display text-2xl">{issuedPass.category.name}</h3>
                    </div>
                  </div>
                  <span className="bg-emerald-500 text-white font-mono text-xs font-bold px-3.5 py-1.5 rounded-full">
                    VALID • {formatIDR(issuedPass.category.price)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-8 p-6 sm:p-7 space-y-5 md:border-r-2 md:border-dashed md:border-festival-navy/25">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-[11px] font-mono uppercase text-festival-muted font-bold">
                          ID Unik Tiket
                        </p>
                        <p className="font-mono font-extrabold text-xl text-wheatopia-blue mt-0.5">
                          {issuedPass.uniqueId}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-mono uppercase text-festival-muted font-bold">
                          Ketentuan Jam Masuk
                        </p>
                        <p className="font-bold text-sm text-festival-navy mt-0.5">
                          {issuedPass.category.timeWindow}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-festival-navy/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-[11px] font-mono uppercase text-festival-muted font-bold">
                          Nama Pengunjung
                        </p>
                        <p className="font-display text-2xl text-festival-navy mt-0.5">
                          {issuedPass.fullName}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-mono uppercase text-festival-muted font-bold">
                          Kota &amp; No. WhatsApp
                        </p>
                        <p className="text-sm font-bold text-festival-navy mt-1">
                          {issuedPass.city} • {issuedPass.phone}
                        </p>
                      </div>
                    </div>

                    <div className="bg-festival-cream-warm border border-wheatopia-blue/25 rounded-2xl p-4 space-y-1">
                      <p className="text-[11px] font-mono uppercase font-bold text-wheatopia-royal">
                        Dicetak / Diterbitkan Pada
                      </p>
                      <p className="font-mono font-bold text-sm text-festival-navy">
                        {issuedPass.printedAtText}
                      </p>
                      <p className="text-xs text-festival-muted">
                        Lokasi: {FESTIVAL_INFO.venue}, {FESTIVAL_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-festival-cream p-6 flex flex-col items-center justify-center text-center gap-3 border-t-2 md:border-t-0 border-dashed border-festival-navy/25">
                    <QrCodeSvg value={issuedPass.qrCode || issuedPass.uniqueId} size={150} />
                    <p className="font-mono text-xs font-bold text-festival-navy flex items-center gap-1.5">
                      <Ticket className="w-3.5 h-3.5 text-wheatopia-blue" />
                      <span>SCAN AT FESTIVAL GATE</span>
                    </p>
                    <div className="w-full space-y-2 pt-2 no-print">
                      <button
                        type="button"
                        onClick={() => downloadFestivalPassPng(issuedPass)}
                        className="w-full inline-flex items-center justify-center gap-2 bg-festival-navy hover:bg-wheatopia-blue text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download E-Ticket (PNG)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-festival-yellow text-festival-navy border-2 border-festival-navy text-xs font-bold py-2 px-4 rounded-xl transition-colors"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Print PDF</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
