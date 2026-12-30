import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkles, UserCheck, Mail, Phone, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthGateModal() {
  const { authModalOpen, closeAuthModal, login, loginAsDemo } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Mohon lengkapi nama lengkap, email, dan nomor WhatsApp aktif Anda.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Format email tidak valid.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await login({ name, email, phone });
      setName('');
      setEmail('');
      setPhone('');
    } catch (err) {
      setError(err.message || 'Gagal menghubungkan ke server database.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    setSubmitting(true);
    try {
      await loginAsDemo();
    } catch (err) {
      setError(err.message || 'Gagal menghubungkan ke server database.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="fixed inset-0 bg-festival-navy/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', damping: 24, stiffness: 320 }}
            className="relative z-10 w-full max-w-md bg-festival-cream border-2 border-festival-navy rounded-3xl shadow-[8px_8px_0px_0px_#F25C05] overflow-hidden"
          >
            {/* Header band */}
            <div className="bg-festival-navy text-white px-6 py-5 relative">
              <button
                type="button"
                onClick={closeAuthModal}
                aria-label="Tutup modal login"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="inline-flex items-center gap-1.5 bg-festival-yellow text-festival-navy px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-2.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Diperlukan Saat Membeli Tiket
              </div>
              <h3 className="font-display text-2xl leading-tight">
                Masuk untuk Lanjut ke Tiket Sriboga Run
              </h3>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                Menjelajah festival bebas tanpa login! Kami hanya membutuhkan datamu sekarang untuk pencetakan BIB &amp; penerbitan E-Ticket.
              </p>
            </div>

            <div className="p-6 space-y-5">
              {/* Quick Demo Button */}
              <button
                type="button"
                disabled={submitting}
                onClick={handleDemoLogin}
                className="w-full flex items-center justify-between gap-3 bg-festival-yellow hover:bg-amber-300 text-festival-navy border-2 border-festival-navy rounded-2xl px-4 py-3 font-bold text-sm shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-60"
              >
                <span className="flex items-center gap-2.5 text-left">
                  <Sparkles className="w-5 h-5 shrink-0" />
                  <span>
                    <span className="block font-extrabold">Masuk Cepat Pakai Akun Demo</span>
                    <span className="block text-[11px] font-medium opacity-80">
                      Nadya Pratama • nadya.pratama@email.com
                    </span>
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-festival-navy/15" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-festival-muted font-semibold">
                  Atau isi data akunmu
                </span>
                <div className="h-px flex-1 bg-festival-navy/15" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-festival-navy mb-1">
                    Nama Lengkap
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Bima Kusuma"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-festival-navy mb-1">
                    Email Aktif (Untuk Pengiriman E-Ticket)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-festival-navy mb-1">
                    Nomor WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-semibold text-festival-red bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-bold text-sm py-3 px-5 rounded-2xl border-2 border-festival-navy shadow-sticker transition-all hover:-translate-y-0.5 disabled:opacity-60"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>{submitting ? 'Menyimpan ke Database...' : 'Masuk & Lanjut Beli Tiket'}</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
