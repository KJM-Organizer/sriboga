import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Lock, MapPin, Plus, Ticket, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTicketing } from '../context/TicketingContext';
import { downloadTicketAsPng } from '../components/ETicketCard';

export default function MyTicketsPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const { getTicketsForUser, startNewOrder } = useTicketing();
  const [filter, setFilter] = useState('all');

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen pt-28 pb-20 bg-festival-cream pattern-dots flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border-2 border-festival-navy rounded-3xl p-8 text-center shadow-sticker space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-festival-yellow border-2 border-festival-navy mx-auto flex items-center justify-center">
            <Lock className="w-7 h-7 text-festival-navy" />
          </div>
          <h1 className="font-display text-3xl text-festival-navy">Masuk untuk Melihat Tiket</h1>
          <p className="text-sm text-festival-muted">
            Silakan login terlebih dahulu untuk mengakses daftar E-Ticket Sriboga Run 2027 milikmu.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-4 py-2.5 rounded-xl border-2 border-festival-navy text-sm font-bold"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={openAuthModal}
              className="px-5 py-2.5 rounded-xl bg-festival-orange text-white border-2 border-festival-navy text-sm font-bold shadow-sticker"
            >
              Login Sekarang
            </button>
          </div>
        </div>
      </main>
    );
  }

  const tickets = getTicketsForUser(user);
  const filtered =
    filter === 'all' ? tickets : tickets.filter((t) => t.categoryId === filter);

  const handleBuyMore = () => {
    startNewOrder('5k', user);
    navigate('/ticketing');
  };

  return (
    <main className="min-h-screen pt-24 pb-20 bg-festival-cream pattern-dots">
      <section className="bg-festival-navy text-white py-10 border-b-4 border-festival-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-festival-yellow hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda Festival</span>
            </button>
            <h1 className="font-display text-3xl sm:text-4xl">Tiket Sriboga Run Saya</h1>
            <p className="text-xs sm:text-sm text-white/75 mt-1">
              Akun: <strong className="text-festival-yellow">{user.name}</strong> ({user.email})
            </p>
          </div>

          <button
            type="button"
            onClick={handleBuyMore}
            className="inline-flex items-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-extrabold text-sm px-5 py-3 rounded-2xl border-2 border-festival-yellow self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Beli Tiket Lagi</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: `Semua (${tickets.length})` },
            { id: '10k', label: '10K Race Run' },
            { id: '5k', label: '5K Fun Run' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold border-2 transition-colors ${
                filter === tab.id
                  ? 'bg-festival-navy text-festival-yellow border-festival-navy'
                  : 'bg-white text-festival-navy border-festival-navy/20 hover:border-festival-navy'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border-2 border-festival-navy rounded-3xl p-10 text-center space-y-4 shadow-festival">
            <div className="w-16 h-16 rounded-2xl bg-festival-cream-warm border-2 border-festival-navy mx-auto flex items-center justify-center">
              <Ticket className="w-8 h-8 text-festival-orange" />
            </div>
            <h2 className="font-display text-2xl text-festival-navy">
              Belum Ada E-Ticket Aktif
            </h2>
            <p className="text-sm text-festival-muted max-w-md mx-auto">
              Amankan slot Sriboga Run 5K atau 10K kamu sekarang untuk mendapatkan jersey resmi, BIB, medali finisher, dan peluang hadiah podium jutaan rupiah!
            </p>
            <button
              type="button"
              onClick={handleBuyMore}
              className="inline-flex items-center gap-2 bg-festival-orange text-white font-extrabold text-sm px-6 py-3 rounded-2xl border-2 border-festival-navy shadow-sticker"
            >
              <span>Daftar Sriboga Run Sekarang</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((t) => (
              <motion.div
                key={t.ticketId}
                whileHover={{ y: -3 }}
                className="bg-white border-2 border-festival-navy rounded-3xl overflow-hidden shadow-festival flex flex-col justify-between"
              >
                <div
                  className={`px-5 py-4 text-white flex items-center justify-between ${
                    t.categoryId === '10k' ? 'bg-festival-navy' : 'bg-festival-orange'
                  }`}
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-festival-yellow font-bold">
                      {t.ticketId} • BIB {t.bibNumber}
                    </p>
                    <h3 className="font-display text-2xl">{t.categoryName}</h3>
                  </div>
                  <span className="bg-emerald-500 text-white text-[11px] font-mono font-bold px-3 py-1 rounded-full">
                    {t.status}
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-mono uppercase text-festival-muted font-bold">
                        Peserta
                      </p>
                      <p className="font-display text-xl text-festival-navy">
                        {t.participantName}
                      </p>
                    </div>
                    <span className="bg-festival-yellow text-festival-navy border border-festival-navy px-3 py-1 rounded-xl text-xs font-mono font-bold">
                      Jersey {t.jerseySize}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-festival-muted">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-festival-orange" />
                      <span>
                        {t.eventDate} • {t.flagOff}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-festival-orange" />
                      <span>{t.venue}</span>
                    </p>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/e-ticket/${t.ticketId}`)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-festival-navy hover:bg-festival-orange text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                    >
                      <span>Lihat Digital Pass</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadTicketAsPng(t)}
                      className="px-4 py-2.5 rounded-xl border-2 border-festival-navy text-xs font-bold text-festival-navy hover:bg-festival-yellow transition-colors"
                    >
                      Download
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
