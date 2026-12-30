import React, { useEffect, useState } from 'react';
import { FESTIVAL_INFO } from '../data/festivalData';

function getTimeLeft(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function CountdownTimer({ variant = 'dark' }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(FESTIVAL_INFO.runTargetIso));

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft(FESTIVAL_INFO.runTargetIso));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Hari', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Jam', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Menit', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Detik', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
      {units.map((u, idx) => (
        <div
          key={u.label}
          className={`rounded-2xl px-3 py-3 sm:px-4 sm:py-3.5 text-center border-2 transition-transform ${
            variant === 'dark'
              ? idx === 3
                ? 'bg-festival-orange text-white border-festival-yellow'
                : 'bg-white/10 backdrop-blur-md text-white border-white/20'
              : 'bg-white text-festival-navy border-festival-navy shadow-sticker'
          }`}
        >
          <div className="font-mono font-bold text-2xl sm:text-3xl tabular-nums leading-none">
            {u.value}
          </div>
          <div
            className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1.5 ${
              variant === 'dark' ? 'text-white/75' : 'text-festival-muted'
            }`}
          >
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
