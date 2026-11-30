/**
 * NavbarControls.jsx — Bilah kontrol global di bagian atas layar
 * - Indikator progres tahap (1 sampai 5)
 * - Tombol navigasi Kembali / Lanjut
 * - Tombol Mute / Unmute audio
 * - Tombol "Edit Nama" di pojok kanan atas
 */
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Pencil,
} from "lucide-react";

const STAGE_LABELS = {
  1: "Pembuka",
  2: "Tiup Lilin",
  3: "Kenangan",
  4: "Surat",
  5: "Harapan",
};

export default function NavbarControls({
  currentStage,
  maxReachedStage,
  onStageClick,
  onBack,
  onNext,
  isMuted,
  isMusicStarted,
  onToggleMute,
  onOpenEditModal,
}) {
  const stages = [1, 2, 3, 4, 5];
  const canGoBack = currentStage > 1;
  const canGoNext = currentStage < maxReachedStage;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/75 backdrop-blur-md border-b border-lavender-200/70 shadow-sm">
      {/* Baris 1: Indikator Progres 5 Tahap */}
      <div className="flex items-center gap-1.5 px-3.5 pt-2.5 pb-1.5">
        {stages.map((stage) => {
          const isActive = stage === currentStage;
          const isCompleted = stage < currentStage;
          const isUnlocked = stage <= maxReachedStage;

          return (
            <button
              key={stage}
              type="button"
              onClick={() => isUnlocked && onStageClick(stage)}
              disabled={!isUnlocked}
              title={`Tahap ${stage}: ${STAGE_LABELS[stage]}`}
              aria-label={`Tahap ${stage}: ${STAGE_LABELS[stage]}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive
                  ? "flex-[1.5] bg-gradient-to-r from-lavender-500 to-lilac-medium shadow-sm"
                  : isCompleted
                    ? "flex-1 bg-lavender-400 hover:bg-lavender-500 cursor-pointer"
                    : isUnlocked
                      ? "flex-1 bg-lavender-300 hover:bg-lavender-400 cursor-pointer"
                      : "w-6 bg-lavender-200/70 cursor-not-allowed"
              }`}
            />
          );
        })}
      </div>

      {/* Baris 2: Navigasi Kembali/Lanjut, Mute/Unmute, dan Edit Nama */}
      <div className="flex items-center justify-between gap-2 px-3.5 pb-2.5">
        {/* Kiri: Navigasi Kembali / Lanjut + Info Tahap */}
        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={onBack}
            disabled={!canGoBack}
            aria-label="Tahap sebelumnya"
            className={`p-1.5 rounded-lg transition-all duration-150 ${
              canGoBack
                ? "bg-lavender-100 text-lavender-900 hover:bg-lavender-200 active:scale-90"
                : "bg-lavender-50 text-lavender-300 cursor-not-allowed"
            }`}
          >
            <ChevronLeft size={16} />
          </button>

          <span className="px-1.5 text-xs font-semibold text-lavender-900 whitespace-nowrap truncate">
            {currentStage}/5 · {STAGE_LABELS[currentStage]}
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label="Tahap berikutnya"
            className={`p-1.5 rounded-lg transition-all duration-150 ${
              canGoNext
                ? "bg-lavender-100 text-lavender-900 hover:bg-lavender-200 active:scale-90"
                : "bg-lavender-50 text-lavender-300 cursor-not-allowed"
            }`}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Kanan: Tombol Mute/Unmute & Tombol Edit Nama */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Nyalakan musik" : "Matikan musik"}
            title={
              !isMusicStarted
                ? "Nyalakan / matikan musik latar"
                : isMuted
                  ? "Musik dimatikan (klik untuk nyalakan)"
                  : "Musik menyala (klik untuk matikan)"
            }
            className={`p-2 rounded-xl transition-all duration-200 active:scale-90 border ${
              isMuted
                ? "bg-lavender-50 border-lavender-200 text-lavender-500 hover:bg-lavender-100"
                : "bg-lavender-100 border-lavender-300 text-lavender-900 hover:bg-lavender-200"
            }`}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>

          {/* <button
            type="button"
            onClick={onOpenEditModal}
            aria-label="Edit Nama"
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-lavender-100 hover:bg-lavender-200 border border-lavender-300 text-lavender-900 active:scale-95 transition-all duration-200"
          >
            <Pencil size={13} />
            <span className="text-xs font-semibold whitespace-nowrap">Edit Nama</span>
          </button> */}
        </div>
      </div>
    </header>
  );
}
