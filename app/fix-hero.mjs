// Jalankan di folder app: node fix-hero.mjs  (hanya class tampilan)
import fs from 'fs';
const L = 'src/pages/LandingPage.jsx';
const F = 'src/components/FloatingStickers.jsx';
const N = 'src/components/Navbar.jsx';
const files = {
    [F]: [
        // lengkungan pakai "top", karena translate ditimpa framer-motion
        ["'sm:translate-y-7'", "'sm:relative sm:top-12'"],
        ["'sm:translate-y-2'", "'sm:relative sm:top-5'"],
        ["'sm:translate-y-0'", "'sm:relative sm:top-0'"],
        ['justify-center gap-2.5 sm:gap-4 ${className}', "justify-center gap-2.5 ${arc ? 'sm:gap-12 sm:pb-12' : 'sm:gap-4'} ${className}"],
    ],
    [L]: [
        // maskot besar, menempel ke tepi layar
        ['absolute left-0 bottom-0 z-20', 'absolute left-[calc(50%-50vw+1vw)] bottom-[-15vw] z-20'],
        ['absolute right-0 bottom-0 z-20', 'absolute right-[calc(50%-50vw+2vw)] bottom-[-15vw] z-20'],
        ['w-40 lg:w-64 h-auto', 'w-[clamp(140px,21vw,400px)] max-w-none h-auto'],
        // logo tengah
        ['w-full max-w-xl flex items-center justify-center', 'w-full max-w-[760px] flex items-center justify-center'],
        ['w-full max-w-md sm:max-w-lg h-auto', 'w-full md:w-[44vw] max-w-[760px] h-auto'],
        // tinggi hero & jarak tombol
        ['min-h-[886px]', 'min-h-screen'],
        ['flex flex-col items-center gap-3 pt-1', 'flex flex-col items-center gap-10 pt-1'],
    ],
    [N]: [
        // logo tanpa kotak putih
        ['bg-white rounded-xl px-2.5 py-1.5 border-2 border-festival-yellow shadow-sm transition-transform', 'transition-transform'],
        ['h-7 sm:h-8 w-auto', 'h-10 sm:h-12 w-auto'],
    ],
};
for (const [path, list] of Object.entries(files)) {
    if (!fs.existsSync(path)) { console.log('File tidak ditemukan:', path); continue; }
    if (fs.existsSync(path + '.bak2')) { console.log('Sudah pernah dijalankan:', path); continue; }
    let code = fs.readFileSync(path, 'utf8');
    fs.writeFileSync(path + '.bak2', code);
    let ok = 0;
    for (const [from, to] of list) {
        if (code.includes(from)) { code = code.split(from).join(to); ok++; }
        else console.log('  tidak cocok:', from);
    }
    fs.writeFileSync(path, code);
    console.log(`${path}: ${ok}/${list.length}`);
}