import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Ticket } from 'lucide-react';
import { useTicketing } from '../context/TicketingContext';
import ETicketCard from '../components/ETicketCard';

export default function ETicketPage() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { getTicketById } = useTicketing();

  const ticket = getTicketById(ticketId);

  if (!ticket) {
    return (
      <main className="min-h-screen pt-28 pb-20 bg-festival-cream pattern-dots flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border-2 border-festival-navy rounded-3xl p-8 text-center space-y-4 shadow-sticker">
          <Ticket className="w-10 h-10 text-festival-orange mx-auto" />
          <h1 className="font-display text-2xl text-festival-navy">E-Ticket Tidak Ditemukan</h1>
          <p className="text-sm text-festival-muted">
            Tiket dengan ID <span className="font-mono font-bold">{ticketId}</span> belum tersedia di sesi browser ini.
          </p>
          <button
            type="button"
            onClick={() => navigate('/my-tickets')}
            className="px-5 py-2.5 rounded-xl bg-festival-navy text-white text-sm font-bold"
          >
            Kembali ke My Tickets
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-20 bg-festival-cream pattern-dots">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            type="button"
            onClick={() => navigate('/my-tickets')}
            className="inline-flex items-center gap-2 text-sm font-bold text-festival-navy hover:text-festival-orange"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke My Tickets</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-sm font-bold text-festival-orange hover:underline"
          >
            Beranda Festival →
          </button>
        </div>

        <ETicketCard ticket={ticket} />
      </div>
    </main>
  );
}
