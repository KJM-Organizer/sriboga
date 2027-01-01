import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthGateModal() {
  const {
    authModalOpen,
    closeAuthModal,
    loginWithCredentials,
    registerAccount,
    loginAsDemo,
  } = useAuth();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const resetFields = () => {
    setName('');
    setEmail('');
    setPhone('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Mohon masukkan format email yang valid.');
      return;
    }

    if (mode === 'login') {
      if (!password) {
        setError('Mohon masukkan password akun Anda.');
        return;
      }
      setSubmitting(true);
      try {
        await loginWithCredentials({ email, password });
        resetFields();
      } catch (err) {
        setError(err.message || 'Email atau password salah.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // mode === 'register'
    if (!name.trim() || name.trim().length < 2) {
      setError('Nama lengkap minimal 2 karakter.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setError('Mohon masukkan nomor WhatsApp aktif.');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Konfirmasi password tidak cocok.');
      return;
    }

    setSubmitting(true);
    try {
      await registerAccount({ name, email, phone, password });
      resetFields();
    } catch (err) {
      setError(err.message || 'Gagal mendaftarkan akun.');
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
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
            className="relative z-10 w-full max-w-md bg-festival-cream border-2 border-festival-navy rounded-3xl shadow-[8px_8px_0px_0px_#0B57E8] overflow-hidden my-auto"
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
                Akun Peserta Sriboga Run
              </div>
              <h3 className="font-display text-2xl leading-tight">
                {mode === 'login'
                  ? 'Masuk ke Akunmu'
                  : 'Daftar Akun Baru (Sign Up)'}
              </h3>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                {mode === 'login'
                  ? 'Masuk menggunakan email & password untuk membeli tiket atau melihat E-Ticket milikmu.'
                  : 'Belum punya akun? Buat akun terlebih dahulu agar E-Ticket & riwayat pesananmu tersimpan aman.'}
              </p>
            </div>

            <div className="p-6 space-y-4">
              {/* Login / Sign Up Switcher Tabs */}
              <div className="grid grid-cols-2 gap-1.5 bg-white border-2 border-festival-navy rounded-2xl p-1">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`py-2 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors ${
                    mode === 'login'
                      ? 'bg-festival-navy text-festival-yellow'
                      : 'text-festival-navy hover:bg-festival-cream'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Login</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className={`py-2 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors ${
                    mode === 'register'
                      ? 'bg-festival-orange text-white'
                      : 'text-festival-navy hover:bg-festival-cream'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Daftar (Sign Up)</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {mode === 'register' && (
                  <>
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
                  </>
                )}

                <div>
                  <label className="block text-xs font-bold text-festival-navy mb-1">
                    Email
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
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === 'register' ? 'Minimal 6 karakter' : 'Masukkan password'}
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Tampilkan/sembunyikan password"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-festival-muted hover:text-festival-navy"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-bold text-festival-navy mb-1">
                      Konfirmasi Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-festival-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Ulangi password"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-festival-navy/20 focus:border-festival-orange focus:outline-none text-sm font-medium"
                      />
                    </div>
                  </div>
                )}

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
                  {mode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                  <span>
                    {submitting
                      ? 'Memproses...'
                      : mode === 'login'
                      ? 'Masuk & Lanjutkan'
                      : 'Daftar Akun & Lanjutkan'}
                  </span>
                </button>
              </form>

              <div className="text-center text-xs text-festival-muted">
                {mode === 'login' ? (
                  <>
                    Belum punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('register')}
                      className="font-extrabold text-wheatopia-blue hover:underline"
                    >
                      Daftar sekarang
                    </button>
                  </>
                ) : (
                  <>
                    Sudah punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="font-extrabold text-wheatopia-blue hover:underline"
                    >
                      Login di sini
                    </button>
                  </>
                )}
              </div>

              {/* Quick Demo Shortcut */}
              <div className="pt-2 border-t border-festival-navy/15">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleDemoLogin}
                  className="w-full flex items-center justify-between gap-3 bg-festival-yellow hover:bg-amber-300 text-festival-navy border-2 border-festival-navy rounded-2xl px-4 py-2.5 font-bold text-xs shadow-sm transition-transform active:translate-y-0.5 disabled:opacity-60"
                >
                  <span className="flex items-center gap-2 text-left">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>
                      <span className="block font-extrabold">Masuk Cepat Akun Demo</span>
                      <span className="block text-[10px] font-medium opacity-80">
                        nadya.pratama@email.com • password123
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
