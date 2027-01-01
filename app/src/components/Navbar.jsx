import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  LogOut,
  Menu,
  Ticket,
  Trophy,
  User,
  Utensils,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTicketing } from '../context/TicketingContext';

const ACTIVITIES_DROPDOWN = [
  {
    label: 'Sriboga Festival',
    desc: 'Tiket Overview • Early 25K & Regular 45K',
    href: '#festival-tickets',
    icon: Ticket,
  },
  {
    label: 'Sriboga Run',
    desc: 'Event Lari 5K & 10K + Hadiah Podium',
    href: '#sriboga-run',
    icon: Trophy,
  },
  {
    label: 'Lain-lain',
    desc: '8 Tenant, Chef Demo, Lomba & Konser',
    href: '#activities',
    icon: Utensils,
  },
];

const LANDING_NAV = [
  { label: 'Overview', href: '#overview' },
  { label: 'Guest Stars', href: '#guest-stars' },
  { label: 'FAQ', href: '#faq' },
];

const TRACKED_SECTIONS = [
  '#overview',
  '#festival-tickets',
  '#activities',
  '#guest-stars',
  '#sriboga-run',
  '#faq',
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activitiesOpen, setActivitiesOpen] = useState(false);
  const [mobileActivitiesOpen, setMobileActivitiesOpen] = useState(false);
  const dropdownRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, requireAuth, logout } = useAuth();
  const { getTicketsForUser, startNewOrder } = useTicketing();

  const isLanding = location.pathname === '/';
  const myTickets = getTicketsForUser(user);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (location.pathname !== '/') {
        setActiveSection('');
        return;
      }

      const scrollMarker = window.scrollY + 150;
      let current = '';
      for (const selector of TRACKED_SECTIONS) {
        const el = document.querySelector(selector);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollMarker >= top) {
          current = selector;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setActivitiesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActivitiesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleJoinRun = (categoryId = '5k') => {
    requireAuth((authedUser) => {
      startNewOrder(categoryId, authedUser);
      navigate('/ticketing');
    });
  };

  const handleOpenMyTickets = () => {
    requireAuth(() => {
      navigate('/my-tickets');
    });
  };

  const handleSectionLink = (hash) => {
    setMobileOpen(false);
    setActivitiesOpen(false);
    if (!isLanding) {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 140);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const solidHeader = !isLanding || scrolled;
  const isActivitiesActive =
    isLanding &&
    ['#festival-tickets', '#sriboga-run', '#activities'].includes(activeSection);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 no-print ${
        solidHeader
          ? 'bg-festival-navy/95 backdrop-blur-md border-b border-white/10 shadow-lg py-2.5'
          : 'bg-gradient-to-b from-festival-navy/75 to-transparent py-4'
      }`}
    >
      <div className="max-w-[1264px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand Logo Only */}
        <Link to="/" className="flex items-center group shrink-0">
          <div className="transition-transform group-hover:scale-105">
            <img
              src="./images/sriboga-logo.png"
              alt="Sriboga Festival 2027"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleSectionLink('#overview')}
            className={`relative group text-sm font-semibold transition-colors py-1 ${
              isLanding && activeSection === '#overview'
                ? 'text-festival-yellow font-bold'
                : 'text-white/90 hover:text-festival-yellow'
            }`}
          >
            Overview
            <span
              className={`absolute left-0 -bottom-0.5 h-0.5 bg-festival-yellow transition-all duration-300 rounded-full ${
                isLanding && activeSection === '#overview' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </button>

          {/* Activities Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setActivitiesOpen(true)}
            onMouseLeave={() => setActivitiesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setActivitiesOpen((prev) => !prev)}
              aria-expanded={activitiesOpen}
              className={`relative group inline-flex items-center gap-1 text-sm font-semibold transition-colors py-1 ${
                isActivitiesActive
                  ? 'text-festival-yellow font-bold'
                  : 'text-white/90 hover:text-festival-yellow'
              }`}
            >
              <span>Activities</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activitiesOpen ? 'rotate-180 text-festival-yellow' : ''
                }`}
              />
              <span
                className={`absolute left-0 -bottom-0.5 h-0.5 bg-festival-yellow transition-all duration-300 rounded-full ${
                  isActivitiesActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </button>

            <AnimatePresence>
              {activitiesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-white text-festival-navy border-2 border-festival-navy rounded-2xl shadow-sticker p-2 space-y-1">
                    {ACTIVITIES_DROPDOWN.map((sub, idx) => {
                      const Icon = sub.icon;
                      const subActive = isLanding && activeSection === sub.href;
                      return (
                        <button
                          key={sub.href}
                          type="button"
                          onClick={() => handleSectionLink(sub.href)}
                          className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors group ${
                            subActive ? 'bg-festival-yellow/40' : 'hover:bg-festival-cream-warm'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              subActive
                                ? 'bg-festival-orange text-white border-festival-navy'
                                : 'bg-festival-yellow/40 border-festival-navy/20 group-hover:bg-festival-orange group-hover:text-white'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-extrabold text-festival-navy group-hover:text-festival-orange">
                              {idx + 1}. {sub.label}
                            </p>
                            <p className="text-[11px] text-festival-muted leading-snug">
                              {sub.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {LANDING_NAV.slice(1).map((item) => {
            const isActive = isLanding && activeSection === item.href;
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleSectionLink(item.href)}
                className={`relative group text-sm font-semibold transition-colors py-1 ${
                  isActive
                    ? 'text-festival-yellow font-bold'
                    : 'text-white/90 hover:text-festival-yellow'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 bg-festival-yellow transition-all duration-300 rounded-full ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            );
          })}

          <Link
            to="/festival-register"
            className={`relative group text-sm font-bold transition-colors py-1 ${
              location.pathname === '/festival-register'
                ? 'text-festival-yellow'
                : 'text-festival-yellow hover:text-white'
            }`}
          >
            Tiket Festival
            <span
              className={`absolute left-0 -bottom-0.5 h-0.5 bg-festival-yellow transition-all duration-300 rounded-full ${
                location.pathname === '/festival-register' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <button
                type="button"
                onClick={handleOpenMyTickets}
                className="flex items-center gap-2 text-xs font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-3.5 py-2 transition-colors"
              >
                <Ticket className="w-3.5 h-3.5 text-festival-yellow" />
                <span>My Tickets</span>
                {myTickets.length > 0 && (
                  <span className="bg-festival-yellow text-festival-navy rounded-full px-1.5 py-0.5 text-[10px] font-mono font-bold">
                    {myTickets.length}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full pl-3 pr-1.5 py-1 text-white">
                <User className="w-3.5 h-3.5 text-festival-yellow" />
                <span className="text-xs font-semibold max-w-[110px] truncate">
                  {user.name.split(' ')[0]}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    if (!isLanding) navigate('/');
                  }}
                  title="Keluar"
                  aria-label="Keluar"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-festival-red flex items-center justify-center transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={handleOpenMyTickets}
              className="text-xs font-semibold text-white/85 hover:text-festival-yellow transition-colors px-2 py-1"
            >
              My Tickets
            </button>
          )}

          <button
            type="button"
            onClick={() => handleJoinRun('5k')}
            className="flex items-center gap-2 bg-festival-orange hover:bg-festival-orange-dark text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full border-2 border-festival-yellow shadow-md transition-all hover:scale-105 active:scale-95"
          >
            <span>Join Sriboga Run</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="lg:hidden w-10 h-10 rounded-xl bg-white/15 text-white flex items-center justify-center border border-white/20"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-festival-navy border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-5 space-y-3">
              {/* Mobile Activities Accordion */}
              <div className="bg-white/5 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileActivitiesOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left text-sm font-bold text-festival-yellow px-3.5 py-2.5"
                >
                  <span>Activities</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileActivitiesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileActivitiesOpen && (
                  <div className="px-3 pb-3 space-y-1.5">
                    {ACTIVITIES_DROPDOWN.map((sub, idx) => (
                      <button
                        key={sub.href}
                        type="button"
                        onClick={() => handleSectionLink(sub.href)}
                        className={`w-full text-left text-xs font-semibold rounded-lg px-3 py-2 ${
                          isLanding && activeSection === sub.href
                            ? 'bg-festival-orange text-white'
                            : 'text-white/90 hover:text-festival-yellow bg-white/10'
                        }`}
                      >
                        {idx + 1}. {sub.label} — <span className="opacity-75">{sub.desc}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {LANDING_NAV.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleSectionLink(item.href)}
                    className={`text-left text-sm font-semibold rounded-xl px-3.5 py-2.5 ${
                      isLanding && activeSection === item.href
                        ? 'bg-festival-yellow text-festival-navy font-bold'
                        : 'text-white/90 hover:text-festival-yellow bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleOpenMyTickets}
                  className="text-left text-sm font-semibold text-festival-yellow bg-white/5 rounded-xl px-3.5 py-2.5 flex items-center gap-2 col-span-2"
                >
                  <Ticket className="w-4 h-4" />
                  <span>My Tickets ({myTickets.length})</span>
                </button>
                <Link
                  to="/festival-register"
                  onClick={() => setMobileOpen(false)}
                  className="text-left text-sm font-bold text-white bg-white/10 rounded-xl px-3.5 py-2.5 col-span-2"
                >
                  Daftar Tiket Masuk Festival (25K / 45K) →
                </Link>
              </div>

              {isAuthenticated && (
                <div className="flex items-center justify-between bg-white/10 rounded-xl px-3.5 py-2.5 text-white text-xs">
                  <span>
                    Login sebagai <strong>{user.name}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                      navigate('/');
                    }}
                    className="text-festival-yellow font-bold underline"
                  >
                    Keluar
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => handleJoinRun('5k')}
                className="w-full flex items-center justify-center gap-2 bg-festival-orange text-white font-bold text-sm py-3 rounded-2xl border-2 border-festival-yellow"
              >
                <span>Beli Tiket Sriboga Run</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
