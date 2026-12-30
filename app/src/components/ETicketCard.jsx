import React from 'react';
import { Calendar, MapPin, Clock, Download, CheckCircle2, Ticket, Printer } from 'lucide-react';

function buildQrMatrix(seedStr) {
  const size = 21;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0, c0) => {
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = ((hash >>> 0) % 10) > 4;
    }
  }
  return grid;
}

export function QrCodeSvg({ value, size = 128 }) {
  const matrix = React.useMemo(() => buildQrMatrix(value || 'SRB-2027'), [value]);
  const cells = matrix.length;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cells} ${cells}`}
      className="bg-white p-2 rounded-xl border-2 border-festival-navy"
      role="img"
      aria-label={`QR Code ${value}`}
    >
      {matrix.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0F172A" />
          ) : null
        )
      )}
    </svg>
  );
}

export function downloadTicketAsPng(ticket) {
  const canvas = document.createElement('canvas');
  canvas.width = 1040;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer Border
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 8;
  ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

  // Left accent header
  ctx.fillStyle = ticket.categoryId === '10k' ? '#0F172A' : '#F25C05';
  ctx.fillRect(16, 16, canvas.width - 32, 118);

  ctx.fillStyle = '#FACC15';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('OFFICIAL E-TICKET • SRIBOGA RUN 2027', 48, 62);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 38px sans-serif';
  ctx.fillText(ticket.categoryName.toUpperCase(), 48, 108);

  // Status pill
  ctx.fillStyle = '#16A34A';
  ctx.fillRect(790, 48, 200, 44);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('PAID & VALID', 822, 76);

  // Details
  ctx.fillStyle = '#5A4138';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('PESERTA', 48, 185);
  ctx.fillText('NOMOR TIKET', 48, 270);
  ctx.fillText('NOMOR BIB', 340, 270);
  ctx.fillText('JERSEY', 550, 270);
  ctx.fillText('TANGGAL & WAKTU', 48, 360);
  ctx.fillText('LOKASI START', 340, 360);

  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 32px sans-serif';
  ctx.fillText(ticket.participantName || '-', 48, 222);

  ctx.font = 'bold 22px monospace';
  ctx.fillText(ticket.ticketId, 48, 302);
  ctx.fillText(ticket.bibNumber || '-', 340, 302);
  ctx.fillText(ticket.jerseySize || 'M', 550, 302);

  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`${ticket.eventDate} • ${ticket.flagOff}`, 48, 392);
  ctx.fillText(ticket.venue, 340, 392);

  // Check-in Box
  ctx.fillStyle = '#FFF6EC';
  ctx.fillRect(48, 430, 660, 82);
  ctx.strokeStyle = '#F25C05';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 430, 660, 82);

  ctx.fillStyle = '#A33900';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`${ticket.gate} • Check-In: ${ticket.checkInTime}`, 68, 464);
  ctx.fillStyle = '#261813';
  ctx.font = '15px sans-serif';
  ctx.fillText('Tunjukkan QR Code ini & KTP/ID asli di gate masuk peserta.', 68, 492);

  // Draw QR Code on right
  const matrix = buildQrMatrix(ticket.ticketId);
  const qrX = 760;
  const qrY = 185;
  const cell = 10;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX - 12, qrY - 12, matrix.length * cell + 24, matrix.length * cell + 24);
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 3;
  ctx.strokeRect(qrX - 12, qrY - 12, matrix.length * cell + 24, matrix.length * cell + 24);

  ctx.fillStyle = '#0F172A';
  matrix.forEach((row, r) => {
    row.forEach((filled, c) => {
      if (filled) {
        ctx.fillRect(qrX + c * cell, qrY + r * cell, cell, cell);
      }
    });
  });

  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 14px monospace';
  ctx.fillText(`ORDER: ${ticket.orderId}`, 755, 436);

  const link = document.createElement('a');
  link.download = `E-Ticket-${ticket.ticketId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export default function ETicketCard({ ticket, showActions = true }) {
  const is10k = ticket.categoryId === '10k';

  return (
    <div className="relative bg-white border-2 border-festival-navy rounded-3xl shadow-festival overflow-hidden print-only-card">
      {/* Top Pass Header */}
      <div
        className={`px-6 py-5 text-white flex flex-wrap items-center justify-between gap-4 ${
          is10k
            ? 'bg-gradient-to-r from-festival-navy via-slate-800 to-festival-navy'
            : 'bg-gradient-to-r from-festival-orange to-festival-red'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-xl p-1.5 border border-festival-yellow">
            <img
              src="./images/sriboga-logo.png"
              alt="Logo Sriboga"
              className="h-7 w-auto object-contain"
            />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-festival-yellow font-bold">
              Official Sriboga Run 2027 Pass
            </p>
            <h3 className="font-display text-2xl leading-tight">{ticket.categoryName}</h3>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-emerald-500 text-white px-3.5 py-1.5 rounded-full text-xs font-mono font-bold border border-white/30">
          <CheckCircle2 className="w-4 h-4" />
          <span>{ticket.status || 'PAID & VALID'}</span>
        </div>
      </div>

      {/* Main Pass Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Details */}
        <div className="lg:col-span-8 p-6 sm:p-7 space-y-5 lg:border-r-2 lg:border-dashed lg:border-festival-navy/25 relative">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-festival-muted font-bold">
                Nama Peserta
              </p>
              <p className="font-display text-2xl sm:text-3xl text-festival-navy mt-0.5">
                {ticket.participantName}
              </p>
            </div>
            <div className="bg-festival-yellow text-festival-navy border-2 border-festival-navy rounded-2xl px-4 py-2 text-center shadow-sticker">
              <p className="text-[10px] font-mono font-bold uppercase">BIB Number</p>
              <p className="font-mono font-extrabold text-lg leading-tight">{ticket.bibNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t border-festival-navy/10">
            <div>
              <p className="text-[11px] font-mono uppercase text-festival-muted font-semibold">
                Nomor Tiket
              </p>
              <p className="font-mono font-bold text-sm text-festival-navy mt-0.5">
                {ticket.ticketId}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase text-festival-muted font-semibold">
                Nomor Order
              </p>
              <p className="font-mono font-bold text-sm text-festival-navy mt-0.5">
                {ticket.orderId}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase text-festival-muted font-semibold">
                Ukuran Jersey
              </p>
              <p className="font-mono font-bold text-sm text-festival-orange mt-0.5">
                Size {ticket.jerseySize}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-festival-cream-warm rounded-2xl p-4 border border-festival-navy/15">
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-festival-orange shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-mono uppercase font-bold text-festival-muted">
                  Tanggal &amp; Flag-Off
                </p>
                <p className="text-sm font-bold text-festival-navy">
                  {ticket.eventDate} • {ticket.flagOff}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-festival-orange shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-mono uppercase font-bold text-festival-muted">
                  Lokasi Start
                </p>
                <p className="text-sm font-bold text-festival-navy">{ticket.venue}</p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-300 rounded-2xl px-4 py-3 text-xs text-festival-navy">
            <Clock className="w-4 h-4 text-festival-orange shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">{ticket.gate}</span> — Check-in pukul{' '}
              <span className="font-bold">{ticket.checkInTime}</span>. Harap membawa kartu identitas asli (KTP/SIM/Kartu Pelajar) saat verifikasi.
            </div>
          </div>
        </div>

        {/* Right QR Stub */}
        <div className="lg:col-span-4 bg-festival-cream p-6 flex flex-col items-center justify-center text-center gap-3 border-t-2 lg:border-t-0 border-dashed border-festival-navy/25">
          <QrCodeSvg value={ticket.ticketId} size={142} />
          <div>
            <p className="font-mono text-xs font-bold text-festival-navy flex items-center justify-center gap-1.5">
              <Ticket className="w-3.5 h-3.5 text-festival-orange" />
              <span>SCAN AT {ticket.gate.split('—')[0].trim()}</span>
            </p>
            <p className="text-[11px] text-festival-muted mt-0.5">
              Valid untuk 1x masuk area start Sriboga Run 2027
            </p>
          </div>

          {showActions && (
            <div className="w-full flex flex-col sm:flex-row lg:flex-col gap-2 pt-2 no-print">
              <button
                type="button"
                onClick={() => downloadTicketAsPng(ticket)}
                className="w-full inline-flex items-center justify-center gap-2 bg-festival-navy hover:bg-festival-orange text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download E-Ticket</span>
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
          )}
        </div>
      </div>
    </div>
  );
}
