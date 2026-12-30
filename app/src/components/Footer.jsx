import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, Instagram, MapPin, ArrowUpRight } from 'lucide-react';
import { FESTIVAL_INFO } from '../data/festivalData';
import { useAuth } from '../context/AuthContext';
import { useTicketing } from '../context/TicketingContext';

export default function Footer() {
  const navigate = useNavigate();
  const { requireAuth } = useAuth();
  const { startNewOrder } = useTicketing();

  const handleGoTicketing = () => {
    requireAuth((authedUser) => {
      startNewOrder('5k', authedUser);
      navigate('/ticketing');
    });
  };

  return (
    <footer className="bg-festival-navy text-white pt-16 pb-10 border-t-4 border-festival-orange no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-3.5 py-2 border-2 border-festival-yellow">
              <img
                src="./images/sriboga-logo.png"
                alt="Sriboga Festival 2027"
                className="h-9 w-auto object-contain"
              />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl text-festival-yellow">
              {FESTIVAL_INFO.theme}
            </h3>
            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              Festival kuliner, kreativitas baking, hiburan musik, dan fun run tahunan oleh{' '}
              <span className="text-white font-semibold">{FESTIVAL_INFO.organizer}</span>.
              Merayakan cita rasa tepung berkualitas &amp; energi komunitas aktif.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-festival-yellow font-bold">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#overview" className="hover:text-festival-yellow transition-colors">
                  Festival Overview
                </a>
              </li>
              <li>
                <a href="#activities" className="hover:text-festival-yellow transition-colors">
                  Zona Aktivitas
                </a>
              </li>
              <li>
                <a href="#sriboga-run" className="hover:text-festival-yellow transition-colors">
                  Sriboga Run 5K &amp; 10K
                </a>
              </li>
              <li>
                <a href="#rundown" className="hover:text-festival-yellow transition-colors">
                  Lineup &amp; Rundown
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-festival-yellow transition-colors">
                  Galeri Momen
                </a>
              </li>
              <li>
                <a href="#/festival-register" className="text-festival-yellow hover:underline font-bold transition-colors">
                  Daftar Tiket Festival (25K / 45K)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleGoTicketing}
                  className="inline-flex items-center gap-1 text-festival-orange hover:text-festival-yellow font-bold transition-colors"
                >
                  <span>Daftar Sriboga Run</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-festival-yellow font-bold">
              Kontak Penyelenggara
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-festival-orange shrink-0 mt-0.5" />
                <span>
                  {FESTIVAL_INFO.venue}, {FESTIVAL_INFO.address}, {FESTIVAL_INFO.city}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-festival-orange shrink-0" />
                <span>{FESTIVAL_INFO.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-festival-orange shrink-0" />
                <span>{FESTIVAL_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-festival-orange shrink-0" />
                <span>{FESTIVAL_INFO.social} (IG / TikTok)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© 2027 Sriboga Festival — {FESTIVAL_INFO.organizer}. All rights reserved.</p>
          <p className="font-mono">
            Prototype Interactive Festival &amp; Sriboga Run Ticketing
          </p>
        </div>
      </div>
    </footer>
  );
}
