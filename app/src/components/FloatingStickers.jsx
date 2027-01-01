import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Music, Footprints, Users, Sparkles } from 'lucide-react';

export function MascotSticker({
  pose = 'welcome',
  className = '',
  imgClassName = 'w-28 sm:w-36 h-auto',
  delay = 0,
}) {
  const srcMap = {
    welcome: './images/theme/mascot-welcome.png',
    run: './images/theme/mascot-run.png',
    jump: './images/theme/mascot-jump.png',
    thumbsup: './images/theme/mascot-thumbsup.png',
    flag: './images/theme/mascot-flag.png',
  };

  return (
    <motion.div
      animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay }}
      className={`select-none pointer-events-none ${className}`}
    >
      <img
        src={srcMap[pose] || srcMap.welcome}
        alt={`Maskot Wheatopia ${pose}`}
        className={`drop-shadow-[0_12px_18px_rgba(6,32,92,0.35)] ${imgClassName}`}
      />
    </motion.div>
  );
}

export function IngredientSticker({
  type = 'wheat-sack',
  className = '',
  imgClassName = 'w-20 sm:w-24 h-auto',
  delay = 0.3,
}) {
  const srcMap = {
    'wheat-sack': './images/theme/sack-wheat.png',
    'flour-sack': './images/theme/sack-flour.png',
    'wheat-bundle': './images/theme/wheat-bundle.png',
  };

  return (
    <motion.div
      animate={{ y: [0, 8, 0], rotate: [2, -2, 2] }}
      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay }}
      className={`select-none pointer-events-none ${className}`}
    >
      <img
        src={srcMap[type] || srcMap['wheat-sack']}
        alt="Ilustrasi gandum dan tepung Sriboga"
        className={`drop-shadow-[0_10px_14px_rgba(6,32,92,0.28)] ${imgClassName}`}
      />
    </motion.div>
  );
}

export function WheatopiaPills({ className = '', arc = false }) {
  const pills = [
    { label: 'FOOD', bg: 'bg-red-600', icon: Utensils, arcClass: 'sm:relative sm:top-12' },
    { label: 'MUSIC', bg: 'bg-blue-600', icon: Music, arcClass: 'sm:relative sm:top-5' },
    { label: 'SPORT', bg: 'bg-emerald-600', icon: Footprints, arcClass: 'sm:relative sm:top-0' },
    { label: 'FAMILY', bg: 'bg-orange-500', icon: Users, arcClass: 'sm:relative sm:top-5' },
    { label: 'EXPERIENCE', bg: 'bg-indigo-600', icon: Sparkles, arcClass: 'sm:relative sm:top-12' },
  ];

  return (
    <div className={`flex flex-wrap items-center justify-center gap-2.5 ${arc ? 'sm:gap-12 sm:pb-12' : 'sm:gap-4'} ${className}`}>
      {pills.map((p, i) => {
        const Icon = p.icon;
        return (
          <motion.span
            key={p.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.06 }}
            className={`${p.bg} ${arc ? p.arcClass : ''} text-white border-2 border-white rounded-full px-3.5 py-1 text-[11px] font-mono font-extrabold tracking-wider inline-flex items-center gap-1.5 shadow-md`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{p.label}</span>
          </motion.span>
        );
      })}
    </div>
  );
}

export function WheatopiaStamp({ className = '' }) {
  return (
    <motion.div
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      className={`select-none pointer-events-none ${className}`}
    >
      <svg width="112" height="112" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#FACC15" stroke="#06205C" strokeWidth="3" strokeDasharray="8 5" />
        <circle cx="60" cy="60" r="40" fill="#FFFFFF" stroke="#06205C" strokeWidth="2.5" />
        <text
          x="60"
          y="55"
          textAnchor="middle"
          fill="#06205C"
          fontFamily="Alatsi, sans-serif"
          fontSize="13"
          fontWeight="700"
        >
          WHEATOPIA
        </text>
        <text
          x="60"
          y="72"
          textAnchor="middle"
          fill="#0B57E8"
          fontFamily="Red Hat Mono, monospace"
          fontSize="11"
          fontWeight="700"
        >
          FESTIVAL
        </text>
      </svg>
    </motion.div>
  );
}
