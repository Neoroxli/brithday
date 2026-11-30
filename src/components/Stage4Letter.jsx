/**
 * Stage4Letter.jsx — Tahap 4: Surat Ucapan & Mini-Interaksi Lucu
 * - Kartu surat personal memakai recipientName & senderName dari state global
 * - Efek mesin ketik (typewriter) + tombol "Tampilkan Semua"
 * - Mini-interaksi tombol hadiah yang bergerak menghindar beberapa kali
 *   saat disentuh/di-hover sebelum akhirnya bisa diklik untuk lanjut ke Tahap 5
 */
import { useState, useEffect, useMemo } from 'react';
import { MailOpen, Sparkles, Gift, ArrowRight, Eye } from 'lucide-react';
import { DEFAULT_CONFIG } from '../config/defaultConfig.js';

const EVADE_OFFSETS = [
  { x: 58, y: -14 },
  { x: -62, y: 12 },
  { x: 48, y: 16 },
];

export default function Stage4Letter({
  config,
  onPlayChime,
  onTriggerConfetti,
  onNext,
}) {
  const recipientName = config.recipientName?.trim() || 'Kamu';
  const senderName = config.senderName?.trim() || 'Seseorang yang Peduli';

  // Sesuaikan teks surat secara dinamis bila recipientName diubah real-time
  const fullLetter = useMemo(() => {
    const baseText = config.letterText || DEFAULT_CONFIG.letterText;
    const defaultName = DEFAULT_CONFIG.recipientName;
    if (defaultName && recipientName !== defaultName) {
      return baseText.replaceAll(defaultName, recipientName);
    }
    return baseText;
  }, [config.letterText, recipientName]);

  const [typedCount, setTypedCount] = useState(0);
  const [showAll, setShowAll] = useState(false);

  // Mini-interaksi tombol hadiah menghindar
  const [evadeCount, setEvadeCount] = useState(0);
  const [isGiftClaimed, setIsGiftClaimed] = useState(false);

  const isTypingDone = showAll || typedCount >= fullLetter.length;
  const displayedText = showAll ? fullLetter : fullLetter.slice(0, typedCount);

  useEffect(() => {
    if (showAll) return;
    if (typedCount >= fullLetter.length) return;

    const timer = setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, 22);

    return () => clearTimeout(timer);
  }, [typedCount, fullLetter, showAll]);

  const maxEvades = EVADE_OFFSETS.length;
  const canClaimGift = evadeCount >= maxEvades;
  const currentOffset =
    !canClaimGift && evadeCount > 0 ? EVADE_OFFSETS[evadeCount - 1] : { x: 0, y: 0 };

  function handleEvadeOrClaim() {
    if (isGiftClaimed) return;

    if (!canClaimGift) {
      setEvadeCount((prev) => Math.min(maxEvades, prev + 1));
      return;
    }

    setIsGiftClaimed(true);
    onPlayChime?.();
    onTriggerConfetti?.({
      mode: 'burst',
      shape: 'heart',
      count: 110,
      originYRatio: 0.55,
    });
  }

  function handleHoverEvade() {
    if (!isGiftClaimed && !canClaimGift) {
      setEvadeCount((prev) => Math.min(maxEvades, prev + 1));
    }
  }

  return (
    <section className="min-h-[calc(100dvh-84px)] flex flex-col justify-between px-5 py-6 gap-5 animate-fade-slide-up">
      {/* Kartu Surat Ucapan */}
      <div className="card-lavender p-5 shadow-lavender relative overflow-hidden">
        {/* Header Surat */}
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-lavender-200/80">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-2 rounded-xl bg-lavender-100 text-lavender-700 shrink-0">
              <MailOpen size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-lavender-600 uppercase tracking-wider">
                Surat Untukmu
              </p>
              <h2 className="text-sm font-bold text-lavender-900 truncate">
                Kepada {recipientName} 💜
              </h2>
            </div>
          </div>

          {!isTypingDone && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-lavender-100 hover:bg-lavender-200 text-[11px] font-semibold text-lavender-900 active:scale-95 transition-all"
            >
              <Eye size={12} />
              Tampilkan Semua
            </button>
          )}
        </div>

        {/* Isi Surat (Typewriter) */}
        <div className="text-[13.5px] leading-relaxed text-slate-700 whitespace-pre-line min-h-[210px]">
          {displayedText}
          {!isTypingDone && (
            <span className="inline-block w-0.5 h-4 bg-lavender-500 ml-0.5 align-middle animate-pulse" />
          )}
        </div>

        {/* Tanda Tangan Pengirim */}
        <div
          className={`mt-4 pt-3 border-t border-lavender-200/70 text-right transition-opacity duration-500 ${
            isTypingDone ? 'opacity-100' : 'opacity-40'
          }`}
        >
          <p className="text-xs text-lavender-600">Dari,</p>
          <p className="text-sm font-bold text-lavender-900">{senderName}</p>
        </div>
      </div>

      {/* Mini-Interaksi Hadiah Spesial */}
      <div className="card-lavender p-4 text-center space-y-3">
        {!isGiftClaimed ? (
          <>
            <div className="space-y-1">
              <p className="text-xs font-bold text-lavender-900 flex items-center justify-center gap-1.5">
                <Sparkles size={14} className="text-lavender-500" />
                Bonus Kejutan Kecil
              </p>
              <p className="text-xs text-slate-600">
                {evadeCount === 0
                  ? `Ada hadiah kecil untuk ${recipientName}. Coba tangkap tombolnya!`
                  : !canClaimGift
                    ? `Eits, meleset! (${evadeCount}/${maxEvades}) Coba kejar lagi~ 😄`
                    : 'Oke deh menyerah! Sekarang kamu bisa buka hadiahnya 💜'}
              </p>
            </div>

            {/* Arena tombol menghindar (terkunci di dalam container agar bebas horizontal scroll) */}
            <div className="relative h-20 w-full flex items-center justify-center overflow-hidden rounded-2xl bg-lavender-50/80 border border-lavender-200/60">
              <button
                type="button"
                onMouseEnter={handleHoverEvade}
                onClick={handleEvadeOrClaim}
                style={{
                  transform: `translate(${currentOffset.x}px, ${currentOffset.y}px)`,
                }}
                className="btn-primary px-5 py-2.5 text-xs sm:text-sm flex items-center gap-2 transition-transform duration-200 ease-out"
              >
                <Gift size={16} />
                <span>{canClaimGift ? 'Klaim Hadiah Sekarang!' : 'Ambil Hadiah'}</span>
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-3 py-1 animate-fade-slide-up">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-lavender-900 text-xs font-bold">
              🎁 Hadiah Terklaim!
            </div>
            <p className="text-sm font-medium text-lavender-900 leading-relaxed px-2">
              {config.specialGiftMessage}
            </p>
            <button
              type="button"
              onClick={onNext}
              className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 text-sm"
            >
              <span>Terbangkan Lentera Harapan</span>
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
