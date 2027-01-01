// Jalankan di root project: node apply-figma-ui.mjs  (hanya mengganti class tampilan)
import fs from 'fs';

const files = {
    'src/pages/LandingPage.jsx': [
        // lebar konten 1232px seperti Figma
        ['max-w-6xl mx-auto', 'max-w-[1264px] mx-auto'],
        // hero
        ['min-h-[88vh]', 'min-h-[886px]'],
        ['bg-gradient-to-b from-wheatopia-deep/55 via-wheatopia-royal/30 to-wheatopia-deep/70', 'bg-[radial-gradient(117%_194%_at_100%_0%,rgba(250,204,21,0.22),transparent_48%),linear-gradient(90deg,rgba(6,32,92,0.9),rgba(0,65,194,0.65)_50%,rgba(11,87,232,0.35))]'],
        ['relative w-full max-w-3xl mx-auto', 'relative w-full max-w-6xl mx-auto'],
        ['-left-12 lg:-left-20 bottom-0', 'left-0 bottom-0'],
        ['-right-12 lg:-right-20 bottom-0', 'right-0 bottom-0'],
        ['w-36 lg:w-44 h-auto', 'w-40 lg:w-64 h-auto'],
        ['px-8 py-3.5 rounded-full border-2 border-white shadow-lg', 'px-8 py-3.5 rounded-2xl border-2 border-white shadow-[4px_4px_0_#FACC15]'],
        // strip kuning
        ['pattern-checker border-t border-white/30', 'pattern-checker bg-white border-t-2 border-festival-navy'],
        ['border-y border-festival-navy/25 py-2.5', 'border-y-2 border-festival-navy py-3.5'],
        // overview & tiket
        ['font-display text-3xl sm:text-4xl lg:text-[42px]', 'font-display text-3xl sm:text-4xl lg:text-5xl'],
        ['border border-festival-navy/20 rounded-2xl p-3.5 sm:p-4 shadow-sm', 'border-2 border-festival-navy rounded-2xl p-3.5 sm:p-4 shadow-[4px_4px_0_#06205C]'],
        ['bg-white border border-slate-200 rounded-3xl p-6 sm:p-8', 'bg-white border-2 border-festival-navy rounded-[32px] p-6 sm:p-8'],
        ['bg-emerald-50 border border-emerald-200', 'bg-emerald-50 border-2 border-emerald-600'],
        ['className={`${entry.accent} border rounded-2xl', 'className={`${entry.accent} border-2 rounded-3xl'],
        // zona aktivitas
        ['bg-white border-y border-slate-200', 'bg-[#EBF3FF] border-y-2 border-festival-navy'],
        ['text-3xl sm:text-4xl text-festival-navy', 'text-3xl sm:text-5xl text-festival-navy'],
        // guest star & info
        ['id="rundown" className="py-16 sm:py-20 bg-festival-cream"', 'id="rundown" className="py-16 sm:py-24 bg-white"'],
        ['bg-white border-2 border-festival-navy rounded-3xl p-6 sm:p-8 shadow-festival', 'bg-[#F4F8FF] border-2 border-festival-navy rounded-3xl p-6 sm:p-8 shadow-[4px_4px_0_#06205C]'],
        ['rounded-2xl p-5 flex flex-col justify-between gap-2 shadow-sm', 'rounded-3xl p-5 flex flex-col justify-between gap-2'],
        // Sriboga Run
        ['border-2 border-festival-yellow/80 shadow-2xl', 'border-2 border-festival-yellow shadow-[8px_8px_0_#F25C05]'],
        ['font-display text-3xl sm:text-4xl leading-tight', 'font-display text-3xl sm:text-5xl leading-tight'],
        ['bg-white text-festival-navy rounded-3xl p-6 shadow-xl', 'bg-white text-festival-navy border-2 border-festival-yellow rounded-3xl p-6 shadow-[6px_6px_0_#F25C05]'],
        ['border border-white/20 rounded-3xl p-6 space-y-5', 'border border-white/20 rounded-[32px] p-6 sm:p-8 space-y-5'],
        ['bg-white text-festival-navy rounded-2xl p-4 sm:p-5 space-y-2.5 shadow-sm', 'bg-white text-festival-navy border-2 border-festival-yellow rounded-2xl p-4 sm:p-5 space-y-2.5'],
        // FAQ
        ['id="faq" className="py-16 sm:py-20 bg-festival-cream"', 'id="faq" className="py-16 sm:py-20 bg-[#EBF3FF]"'],
        ['max-w-3xl mx-auto px-4', 'max-w-[880px] mx-auto px-4'],
        ['bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm', 'bg-white border-2 border-festival-navy rounded-2xl overflow-hidden shadow-sm'],
    ],
    'src/components/Navbar.jsx': [
        ['max-w-7xl mx-auto', 'max-w-[1264px] mx-auto'],
        [": 'text-white/90 hover:text-festival-yellow'\n            }`}\n          >\n            Tiket Festival", ": 'text-festival-yellow hover:text-white'\n            }`}\n          >\n            Tiket Festival"],
    ],
};

for (const [path, list] of Object.entries(files)) {
    if (!fs.existsSync(path)) { console.log('File tidak ditemukan:', path); continue; }
    if (fs.existsSync(path + '.bak')) { console.log('Sudah pernah dijalankan, dilewati:', path); continue; }
    let code = fs.readFileSync(path, 'utf8');
    fs.writeFileSync(path + '.bak', code);
    const crlf = code.includes('\r\n');
    code = code.replace(/\r\n/g, '\n');
    let ok = 0;
    for (const [from, to] of list) {
        if (code.includes(from)) { code = code.split(from).join(to); ok++; }
        else console.log('  tidak cocok:', from);
    }
    fs.writeFileSync(path, crlf ? code.replace(/\n/g, '\r\n') : code);
    console.log(`${path}: ${ok}/${list.length} perubahan diterapkan`);
}