/**
 * Stage3Memories.jsx — Tahap 3: Galeri Kenangan (Polaroid 3D Flip)
 * - Menampilkan kartu Polaroid dari MEMORIES_DATA
 * - Mendukung gestur geser (swipe), tombol panah, dan indikator titik
 * - Ketukan pada kartu memutar 3D (preserve-3d + backface-visibility: hidden)
 *   untuk membaca pesan rahasia di balik kartu tanpa teks terbalik (mirrored)
 */
import { useState, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function Stage3Memories({ memories = [], onNext }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedIds, setFlippedIds] = useState({});
  const touchStartXRef = useRef(null);

  const total = memories.length;
  const currentMemory = memories[activeIndex] || null;
  const isFlipped = currentMemory
    ? Boolean(flippedIds[currentMemory.id])
    : false;

  function goPrevCard() {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function goNextCard() {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }

  function toggleFlip(id) {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleTouchStart(e) {
    touchStartXRef.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    if (touchStartXRef.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(diffX) > 45) {
      if (diffX < 0) {
        goNextCard();
      } else {
        goPrevCard();
      }
    }
  }

  function formatDate(dateStr) {
    try {
      return new Date(dateStr).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  }

  if (!currentMemory) {
    return null;
  }

  return (
    <section className="min-h-[calc(100dvh-84px)] flex flex-col items-center justify-between px-5 py-6 text-center animate-fade-slide-up">
      {/* Header */}
      <div className="space-y-1.5 pt-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-lavender-200 shadow-card">
          <Sparkles size={13} className="text-lavender-500" />
          <span className="text-xs font-semibold text-lavender-900">
            Galeri Kenangan · {activeIndex + 1} / {total}
          </span>
        </div>
        <h2 className="text-xl font-bold text-lavender-900 pt-1">
          Potret Momen Manis
        </h2>
        <p className="text-xs text-slate-600">
          Ketuk kartu Polaroid untuk membalik & lihat pesan rahasianya ✨
        </p>
      </div>

      {/* Area Kartu Polaroid 3D Flip + Navigasi Panah */}
      <div
        className="relative w-full flex items-center justify-center gap-2 my-3"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Panah Kiri */}
        <button
          type="button"
          onClick={goPrevCard}
          aria-label="Kenangan sebelumnya"
          className="shrink-0 p-2 rounded-full bg-white/85 border border-lavender-200 text-lavender-800 shadow-card hover:bg-lavender-100 active:scale-90 transition-all"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Wrapper Perspektif 3D */}
        <div
          className="w-full max-w-[270px] h-[300px]"
          style={{ perspective: "1100px" }}
        >
          <button
            type="button"
            onClick={() => toggleFlip(currentMemory.id)}
            aria-label={
              isFlipped
                ? "Balikkan kartu ke sisi depan"
                : "Balikkan kartu untuk membaca pesan rahasia"
            }
            className={`flip-card-inner relative w-full h-full text-left cursor-pointer focus:outline-none ${
              isFlipped ? "flipped" : ""
            }`}
          >
            {/* SISI DEPAN POLAROID */}
            <div className="flip-card-front absolute inset-0 bg-white rounded-2xl p-3.5 pb-5 shadow-lavender-lg border border-lavender-200/80 flex flex-col justify-between">
              {/* Frame Foto Ilustrasi Pastel */}
              <div
                className="w-full h-[220px] rounded-xl flex flex-col items-center justify-center relative overflow-hidden border border-lavender-200/50"
                style={{
                  background: `linear-gradient(145deg, ${currentMemory.themeColor || "#EDE9FE"}, #FAF5FF)`,
                }}
              >
                {/* Dekorasi lingkaran lembut */}
                <div
                  aria-hidden="true"
                  className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-40"
                  style={{
                    backgroundColor: currentMemory.accentColor || "#C4B5FD",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-8 -left-6 w-28 h-28 rounded-full opacity-25"
                  style={{
                    backgroundColor: currentMemory.accentColor || "#A78BFA",
                  }}
                />

                <span className="text-6xl drop-shadow-sm animate-float absolute z-10">
                  {/* {currentMemory.illustration} */}
                  <img
                    src={currentMemory.illustration}
                    alt=""
                    className="object-cover"
                  />
                </span>

                <span className="mt-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/80 text-[10px] font-semibold text-lavender-900 shadow-sm relative z-10">
                  <RotateCw size={10} />
                  Ketuk untuk balik
                </span>
              </div>

              {/* Caption Polaroid */}
              <div className="pt-3 px-1">
                {/* <p className="text-[11px] font-medium text-lavender-600">
                  {formatDate(currentMemory.date)}
                </p> */}
                <h3 className="text-base font-bold text-lavender-900 leading-snug mt-0.5 truncate">
                  {currentMemory.title}
                </h3>
              </div>
            </div>

            {/* SISI BELAKANG POLAROID (Pesan Rahasia, tidak mirrored) */}
            <div className="flip-card-back absolute inset-0 bg-gradient-to-br from-lavender-50 via-white to-lavender-100 rounded-2xl p-5 shadow-lavender-lg border-2 border-lavender-300 flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between text-[11px] font-semibold text-lavender-600">
                <span>Pesan Rahasia 💌</span>
                <span>#{currentMemory.id}</span>
              </div>

              <div className="my-auto px-1 space-y-3">
                <div className="text-3xl">{currentMemory.icon}</div>
                {/* <p className="text-sm font-medium text-lavender-900 leading-relaxed">
                  “{currentMemory.secretNote}”
                </p> */}
              </div>

              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-lavender-600">
                <RotateCw size={11} />
                <span>Ketuk lagi untuk kembali</span>
              </div>
            </div>
          </button>
        </div>

        {/* Panah Kanan */}
        <button
          type="button"
          onClick={goNextCard}
          aria-label="Kenangan berikutnya"
          className="shrink-0 p-2 rounded-full bg-white/85 border border-lavender-200 text-lavender-800 shadow-card hover:bg-lavender-100 active:scale-90 transition-all"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Indikator Titik & Tombol Lanjut */}
      <div className="w-full space-y-4 pb-3">
        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2">
          {memories.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Pilih kenangan ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-6 bg-lavender-500"
                  : "w-2 bg-lavender-300 hover:bg-lavender-400"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 text-sm"
        >
          <span>Baca Surat Spesial</span>
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}
