/**
 * Stage2Cake.jsx — Tahap 2: Momen Tiup Lilin Interaktif
 * - Ilustrasi kue ulang tahun 2 tingkat bertema pastel dengan 3 lilin menyala
 * - Api lilin bergoyang halus; ketuk tiap lilin (atau tombol tiup semua) untuk memadamkan
 * - Lilin yang padam memunculkan animasi asap tipis
 * - Saat seluruh lilin padam: picu konfeti, tampilkan "Selamat Ulang Tahun, [recipientName]!"
 *   beserta usianya ([age]), lalu munculkan tombol lanjut ke Tahap 3.
 */
import { useState, useEffect, useRef } from 'react';
import { Wind, ArrowRight, Sparkles } from 'lucide-react';

const INITIAL_CANDLES = [
  { id: 1, lit: true, color: '#C4B5FD', stripe: '#A78BFA' },
  { id: 2, lit: true, color: '#F9A8D4', stripe: '#F472B6' },
  { id: 3, lit: true, color: '#FDE68A', stripe: '#FBBF24' },
];

export default function Stage2Cake({
  config,
  onPlayChime,
  onTriggerConfetti,
  onNext,
}) {
  const [candles, setCandles] = useState(INITIAL_CANDLES);
  const hasCelebratedRef = useRef(false);

  const litCount = candles.filter((c) => c.lit).length;
  const allOut = litCount === 0;

  const recipientName = config.recipientName?.trim() || 'Kamu';
  const age = config.age || 25;

  // Picu konfeti & chime tepat sekali saat seluruh lilin padam
  useEffect(() => {
    if (allOut && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      onPlayChime?.();
      onTriggerConfetti?.({
        mode: 'burst',
        count: 150,
        shape: 'mixed',
        originYRatio: 0.36,
      });
    }
  }, [allOut, onPlayChime, onTriggerConfetti]);

  function handleBlowCandle(id) {
    setCandles((prev) =>
      prev.map((candle) =>
        candle.id === id && candle.lit ? { ...candle, lit: false } : candle
      )
    );
  }

  function handleBlowAll() {
    if (allOut) return;
    setCandles((prev) => prev.map((candle) => ({ ...candle, lit: false })));
  }

  return (
    <section className="min-h-[calc(100dvh-84px)] flex flex-col items-center justify-between px-6 py-7 text-center animate-fade-slide-up">
      {/* Header Instruksi atau Ucapan Selamat */}
      <div className="w-full space-y-2 pt-1">
        {!allOut ? (
          <>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-lavender-200 text-xs font-semibold text-lavender-900 shadow-card">
              🕯️ {litCount} Lilin Menyala
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-lavender-900 pt-1">
              Buat Permintaan & Tiup Lilinnya
            </h2>
            <p className="text-sm text-slate-600 max-w-[300px] mx-auto">
              Ketuk setiap api lilin di atas kue untuk memadamkannya satu per satu.
            </p>
          </>
        ) : (
          <div className="space-y-2 animate-fade-slide-up">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-lavender-100 to-pink-100 border border-lavender-300 shadow-card">
              <Sparkles size={14} className="text-lavender-700 animate-twinkle" />
              <span className="text-xs font-bold text-lavender-900">
                Selamat Ulang Tahun ke-{age}! 🎉
              </span>
            </div>

            <h2 className="text-2xl sm:text-[26px] font-bold text-lavender-900 leading-snug px-2">
              Selamat Ulang Tahun, {recipientName}!
            </h2>

            <p className="text-sm text-slate-600 max-w-[310px] mx-auto leading-relaxed">
              Semoga di usia <span className="font-semibold text-lavender-900">{age} tahun</span> ini,
              semua doa baik dan harapan indahmu terkabul satu per satu.
            </p>
          </div>
        )}
      </div>

      {/* Ilustrasi Kue 2 Tingkat Pastel + 3 Lilin Interaktif */}
      <div className="relative my-4 w-full max-w-[300px] flex flex-col items-center justify-center select-none">
        {/* Glow latar belakang kue */}
        <div
          aria-hidden="true"
          className="absolute w-60 h-60 rounded-full bg-gradient-to-b from-lavender-200/50 via-pink-100/40 to-amber-100/30 blur-2xl"
        />

        {/* Barisan 3 Lilin Interaktif di atas kue */}
        <div className="relative z-20 flex items-end justify-center gap-7 -mb-2">
          {candles.map((candle) => (
            <button
              key={candle.id}
              type="button"
              onClick={() => handleBlowCandle(candle.id)}
              aria-label={
                candle.lit
                  ? `Tiup lilin ${candle.id}`
                  : `Lilin ${candle.id} sudah padam`
              }
              className={`group relative flex flex-col items-center focus:outline-none ${
                candle.lit ? 'cursor-pointer active:scale-95' : 'cursor-default'
              }`}
            >
              {/* Area Api / Asap */}
              <div className="relative h-12 w-10 flex items-end justify-center mb-0.5">
                {candle.lit ? (
                  /* Api lilin menyala & bergoyang */
                  <div className="relative flex flex-col items-center animate-candle-flame origin-bottom">
                    {/* Glow api */}
                    <div className="absolute -inset-2 rounded-full bg-amber-300/45 blur-md" />
                    {/* Api luar */}
                    <div
                      className="w-4 h-7 bg-gradient-to-t from-amber-500 via-amber-300 to-yellow-100 rounded-full shadow-[0_0_12px_rgba(251,191,36,0.75)]"
                      style={{
                        borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
                      }}
                    />
                    {/* Inti api */}
                    <div
                      className="absolute bottom-1 w-2 h-3.5 bg-white/90 rounded-full"
                      style={{
                        borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
                      }}
                    />
                  </div>
                ) : (
                  /* Animasi asap tipis saat lilin padam */
                  <div className="relative flex flex-col items-center pointer-events-none">
                    <span
                      className="w-2.5 h-5 rounded-full bg-slate-300/70 blur-[2px] animate-smoke"
                    />
                    <span
                      className="absolute -top-2 w-2 h-4 rounded-full bg-lavender-300/60 blur-[2px] animate-smoke"
                      style={{ animationDelay: '0.18s' }}
                    />
                  </div>
                )}
              </div>

              {/* Sumbu lilin */}
              <div className="w-0.5 h-2 bg-slate-600 rounded-full" />

              {/* Batang lilin */}
              <div
                className="w-4 h-14 rounded-t-md rounded-b-sm shadow-sm relative overflow-hidden border border-white/60 transition-transform group-hover:scale-105"
                style={{ backgroundColor: candle.color }}
              >
                {/* Motif garis diagonal pastel */}
                <div
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      -45deg,
                      ${candle.stripe},
                      ${candle.stripe} 4px,
                      transparent 4px,
                      transparent 9px
                    )`,
                  }}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Kue 2 Tingkat Pastel SVG */}
        <svg
          width="260"
          height="168"
          viewBox="0 0 260 168"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 drop-shadow-[0_12px_24px_rgba(167,139,250,0.28)]"
        >
          {/* Piring kue */}
          <ellipse cx="130" cy="152" rx="116" ry="13" fill="#FFFFFF" />
          <ellipse cx="130" cy="150" rx="108" ry="10" fill="#EDE9FE" />

          {/* Tingkat 1 (Bawah) */}
          <rect x="40" y="84" width="180" height="64" rx="16" fill="url(#tier1Grad)" />
          {/* Krim leleh tingkat bawah */}
          <path
            d="M40 94C40 87 46 84 52 84H208C214 84 220 87 220 94V102C212 108 202 108 194 101C186 110 174 110 166 101C158 111 144 111 136 101C128 111 114 111 106 101C98 110 86 110 78 101C70 109 58 109 50 101C45 104 42 104 40 102V94Z"
            fill="#FFFDF9"
          />
          {/* Hiasan mutiara pastel tingkat bawah */}
          <circle cx="70" cy="126" r="4" fill="#F9A8D4" />
          <circle cx="100" cy="130" r="4" fill="#FDE68A" />
          <circle cx="130" cy="126" r="4" fill="#A78BFA" />
          <circle cx="160" cy="130" r="4" fill="#F9A8D4" />
          <circle cx="190" cy="126" r="4" fill="#FDE68A" />

          {/* Tingkat 2 (Atas) */}
          <rect x="66" y="28" width="128" height="58" rx="14" fill="url(#tier2Grad)" />
          {/* Krim leleh tingkat atas */}
          <path
            d="M66 38C66 31 72 28 78 28H182C188 28 194 31 194 38V44C187 50 177 50 170 43C162 52 150 52 142 43C134 52 122 52 114 43C106 52 94 52 86 43C79 49 71 49 66 44V38Z"
            fill="#FFFFFF"
          />
          {/* Hiasan bintang/dot kecil tingkat atas */}
          <circle cx="92" cy="64" r="3.5" fill="#FDE68A" />
          <circle cx="130" cy="67" r="4" fill="#F472B6" />
          <circle cx="168" cy="64" r="3.5" fill="#FDE68A" />

          <defs>
            <linearGradient id="tier1Grad" x1="40" y1="84" x2="220" y2="148" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DDD6FE" />
              <stop offset="1" stopColor="#C4B5FD" />
            </linearGradient>
            <linearGradient id="tier2Grad" x1="66" y1="28" x2="194" y2="86" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FBCFE8" />
              <stop offset="1" stopColor="#F9A8D4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Tombol Aksi Bawah */}
      <div className="w-full space-y-2.5 pb-4">
        {!allOut ? (
          <button
            type="button"
            onClick={handleBlowAll}
            className="w-full btn-secondary flex items-center justify-center gap-2 py-3.5 text-sm"
          >
            <Wind size={17} className="text-lavender-700" />
            <span>Tiup Semua Lilin Sekaligus</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-base animate-fade-slide-up"
          >
            <span>Lihat Galeri Kenangan</span>
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </section>
  );
}
