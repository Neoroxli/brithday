/**
 * Stage1Gift.jsx — Tahap 1: Layar Pembuka (Pemicu Kejutan & Musik)
 * - Ilustrasi kotak kado bertema lavender dengan animasi mengambang ringan
 * - Tombol "Buka Kejutan" memicu konfeti, memulai Web Audio API,
 *   lalu transisi halus ke Tahap 2.
 */
import { useState } from 'react';
import { Sparkles, Gift } from 'lucide-react';

export default function Stage1Gift({
  config,
  onStartMusic,
  onPlayChime,
  onTriggerConfetti,
  onNext,
}) {
  const [isOpening, setIsOpening] = useState(false);

  const recipientName = config.recipientName?.trim() || 'Kamu';

  function handleOpenSurprise() {
    if (isOpening) return;
    setIsOpening(true);

    // 1. Mulai melodi Web Audio API tepat pada user gesture (aturan autoplay browser)
    onStartMusic?.();
    onPlayChime?.();

    // 2. Picu ledakan konfeti pastel
    onTriggerConfetti?.({
      mode: 'burst',
      count: 130,
      shape: 'mixed',
      originYRatio: 0.42,
    });

    // 3. Transisi halus ke Tahap 2
    setTimeout(() => {
      onNext?.();
    }, 650);
  }

  return (
    <section
      className={`min-h-[calc(100dvh-84px)] flex flex-col items-center justify-between px-6 py-8 text-center transition-all duration-500 ${
        isOpening ? 'opacity-0 scale-95 translate-y-2' : 'opacity-100 animate-fade-slide-up'
      }`}
    >
      {/* Header sapaan */}
      <div className="pt-2 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-lavender-200 shadow-card">
          <Sparkles size={14} className="text-lavender-500 animate-twinkle" />
          <span className="text-xs font-semibold text-lavender-900 tracking-wide">
            Ada Kejutan Spesial
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-lavender-900 leading-tight pt-1">
          Untuk {recipientName} ✨
        </h1>
        <p className="text-sm text-slate-600 max-w-[290px] mx-auto leading-relaxed">
          Sebuah kado kecil penuh doa dan kenangan manis sudah menantimu di dalam.
        </p>
      </div>

      {/* Ilustrasi Kotak Kado Lavender */}
      <div className="relative my-4 flex items-center justify-center">
        {/* Glow lembut di belakang kado */}
        <div
          aria-hidden="true"
          className="absolute w-52 h-52 rounded-full bg-gradient-to-tr from-lavender-300/50 via-lavender-200/40 to-pink-200/40 blur-2xl animate-pulse-soft"
        />

        {/* Bintang-bintang kecil dekoratif */}
        <span
          aria-hidden="true"
          className="absolute -top-3 -left-4 text-lavender-400 text-lg animate-twinkle"
        >
          ✦
        </span>
        <span
          aria-hidden="true"
          className="absolute top-6 -right-5 text-pink-300 text-base animate-twinkle"
          style={{ animationDelay: '0.6s' }}
        >
          ✦
        </span>
        <span
          aria-hidden="true"
          className="absolute -bottom-2 left-2 text-amber-300 text-sm animate-twinkle"
          style={{ animationDelay: '1.1s' }}
        >
          ✦
        </span>

        {/* Kotak Kado SVG Interaktif */}
        <button
          type="button"
          onClick={handleOpenSurprise}
          aria-label="Ketuk kotak kado untuk membuka kejutan"
          className={`relative z-10 cursor-pointer focus:outline-none group transition-transform duration-500 ${
            isOpening ? 'scale-110 -translate-y-3' : 'animate-float hover:scale-105 active:scale-95'
          }`}
        >
          <svg
            width="190"
            height="190"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_14px_28px_rgba(167,139,250,0.35)]"
          >
            {/* Bayangan bawah */}
            <ellipse cx="100" cy="178" rx="58" ry="10" fill="#DDD6FE" opacity="0.65" />

            {/* Badan Kotak Kado */}
            <rect x="38" y="84" width="124" height="86" rx="16" fill="url(#boxGrad)" />
            {/* Highlight lembut sisi kiri kotak */}
            <rect x="44" y="90" width="16" height="74" rx="8" fill="#FFFFFF" opacity="0.28" />

            {/* Pita Vertikal Badan */}
            <rect x="90" y="84" width="20" height="86" fill="url(#ribbonGrad)" />

            {/* Tutup Kotak (sedikit terangkat saat isOpening) */}
            <g
              className="transition-transform duration-500 origin-center"
              style={{
                transform: isOpening ? 'translateY(-14px) rotate(-4deg)' : 'translateY(0)',
              }}
            >
              <rect x="30" y="60" width="140" height="30" rx="12" fill="url(#lidGrad)" />
              <rect x="90" y="60" width="20" height="30" fill="url(#ribbonGrad)" />

              {/* Pita Simpul Atas Kiri */}
              <path
                d="M100 60C84 34 52 38 56 56C59 68 85 64 100 60Z"
                fill="#F9A8D4"
                stroke="#F472B6"
                strokeWidth="1.5"
              />
              {/* Pita Simpul Atas Kanan */}
              <path
                d="M100 60C116 34 148 38 144 56C141 68 115 64 100 60Z"
                fill="#FBCFE8"
                stroke="#F472B6"
                strokeWidth="1.5"
              />
              {/* Simpul Tengah */}
              <circle cx="100" cy="59" r="9" fill="#F472B6" />
              <circle cx="98" cy="57" r="3" fill="#FFF1F2" opacity="0.8" />
            </g>

            <defs>
              <linearGradient id="boxGrad" x1="38" y1="84" x2="162" y2="170" gradientUnits="userSpaceOnUse">
                <stop stopColor="#DDD6FE" />
                <stop offset="1" stopColor="#C4B5FD" />
              </linearGradient>
              <linearGradient id="lidGrad" x1="30" y1="60" x2="170" y2="90" gradientUnits="userSpaceOnUse">
                <stop stopColor="#EDE9FE" />
                <stop offset="1" stopColor="#C4B5FD" />
              </linearGradient>
              <linearGradient id="ribbonGrad" x1="90" y1="60" x2="110" y2="170" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F9A8D4" />
                <stop offset="1" stopColor="#C084FC" />
              </linearGradient>
            </defs>
          </svg>
        </button>
      </div>

      {/* Tombol CTA Buka Kejutan */}
      <div className="w-full space-y-3 pb-4">
        <button
          type="button"
          onClick={handleOpenSurprise}
          disabled={isOpening}
          className="w-full btn-primary flex items-center justify-center gap-2.5 py-4 text-base"
        >
          <Gift size={20} className="animate-bounce-soft" />
          <span>{isOpening ? 'Membuka Kejutan...' : 'Buka Kejutan'}</span>
        </button>

        <p className="text-[11px] text-lavender-700/80">
          Pastikan volume perangkatmu menyala untuk musik kotak musik lembut 🎵
        </p>
      </div>
    </section>
  );
}
