/**
 * App.jsx — Root komponen Birthday Greeting App
 * Orkestrasi state global: konfigurasi personalisasi, navigasi 5 tahap,
 * audioEngine (Web Audio API), confetti (HTML5 Canvas), dan modal Edit Nama.
 */
import { useState, useCallback, useRef, useEffect } from "react";
import { DEFAULT_CONFIG, MEMORIES_DATA } from "./config/defaultConfig.js";
import {
  startMusic,
  stopMusic,
  setMuted as setEngineMuted,
  playChime,
} from "./utils/audioEngine.js";
import { triggerConfettiBurst, triggerConfettiRain } from "./utils/confetti.js";
import NavbarControls from "./components/NavbarControls.jsx";
import EditNameModal from "./components/EditNameModal.jsx";
import Stage1Gift from "./components/Stage1Gift.jsx";
import Stage2Cake from "./components/Stage2Cake.jsx";
import Stage3Memories from "./components/Stage3Memories.jsx";
import Stage4Letter from "./components/Stage4Letter.jsx";
import Stage5Wishes from "./components/Stage5Wishes.jsx";

export default function App() {
  // ── State: Konfigurasi personalisasi (real-time) ──
  const [config, setConfig] = useState({ ...DEFAULT_CONFIG });

  // ── State: Navigasi tahap (1..5) ──
  const [currentStage, setCurrentStage] = useState(1);
  const [maxReachedStage, setMaxReachedStage] = useState(1);

  // ── State: Audio (Web Audio API) ──
  const [isMusicStarted, setIsMusicStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // ── State: Modal Edit Nama ──
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // ── Ref: Canvas Confetti Global ──
  const confettiCanvasRef = useRef(null);

  // Sinkronkan status mute ke audioEngine
  useEffect(() => {
    setEngineMuted(isMuted);
  }, [isMuted]);

  // Bersihkan audio saat unmount
  useEffect(() => {
    return () => {
      stopMusic();
    };
  }, []);

  // ── Trigger Confetti Global ──
  const handleTriggerConfetti = useCallback((options = {}) => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return () => {};

    const { mode = "burst", ...rest } = options;
    if (mode === "rain") {
      return triggerConfettiRain(canvas, rest);
    }
    return triggerConfettiBurst(canvas, rest);
  }, []);

  // ── Trigger Audio (untuk tombol Buka Kejutan di Tahap 1 atau unmute) ──
  const handleStartMusic = useCallback(() => {
    setIsMusicStarted(true);
    setEngineMuted(isMuted);
    startMusic();
  }, [isMuted]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prevMuted) => {
      const nextMuted = !prevMuted;
      setEngineMuted(nextMuted);

      // Jika user menyalakan audio sebelum Tahap 1 memulai musik, mulai sekarang
      if (!nextMuted && !isMusicStarted) {
        setIsMusicStarted(true);
        startMusic();
      }
      return nextMuted;
    });
  }, [isMusicStarted]);

  // ── Handler: Navigasi tahap ──
  const goToStage = useCallback((stage) => {
    const clamped = Math.max(1, Math.min(5, stage));
    setCurrentStage(clamped);
    setMaxReachedStage((prev) => Math.max(prev, clamped));
  }, []);

  const goBack = useCallback(() => {
    setCurrentStage((prev) => Math.max(1, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentStage((prev) => {
      const next = Math.min(5, prev + 1);
      setMaxReachedStage((maxPrev) => Math.max(maxPrev, next));
      return next;
    });
  }, []);

  const restartAll = useCallback(() => {
    setCurrentStage(1);
    setMaxReachedStage(1);
  }, []);

  // ── Props bersama yang diteruskan ke tiap tahap ──
  const stageSharedProps = {
    config,
    isMuted,
    isMusicStarted,
    onStartMusic: handleStartMusic,
    onPlayChime: playChime,
    onTriggerConfetti: handleTriggerConfetti,
    onNext: goNext,
    onBack: goBack,
  };

  function renderStage() {
    switch (currentStage) {
      case 1:
        return <Stage1Gift {...stageSharedProps} />;
      case 2:
        return <Stage2Cake {...stageSharedProps} />;
      case 3:
        return (
          <Stage3Memories {...stageSharedProps} memories={MEMORIES_DATA} />
        );
      case 4:
        return <Stage4Letter {...stageSharedProps} />;
      case 5:
        return <Stage5Wishes {...stageSharedProps} onRestart={restartAll} />;
      default:
        return null;
    }
  }

  return (
    <div className="app-wrapper">
      {/* Canvas Confetti Global (di atas konten, tidak menghalangi klik) */}
      <canvas
        ref={confettiCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-full z-50"
      />

      {/* Bilah Kontrol Global Atas */}
      <NavbarControls
        currentStage={currentStage}
        maxReachedStage={maxReachedStage}
        onStageClick={goToStage}
        onBack={goBack}
        onNext={goNext}
        isMuted={isMuted}
        isMusicStarted={isMusicStarted}
        onToggleMute={handleToggleMute}
        onOpenEditModal={() => setIsEditModalOpen(true)}
      />

      {/* Konten Tahap Aktif */}
      <main className="relative z-10">{renderStage()}</main>

      {/* Modal Edit Nama Real-Time */}
      <EditNameModal
        isOpen={isEditModalOpen}
        config={config}
        onChangeConfig={setConfig}
        onClose={() => setIsEditModalOpen(false)}
      />

      {/* Dekorasi latar — lingkaran lavender lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        style={{ maxWidth: 430, left: "50%", transform: "translateX(-50%)" }}
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20 animate-float-slow"
            style={{
              width: 40 + i * 20,
              height: 40 + i * 20,
              background: "radial-gradient(circle, #C4B5FD, #EDE9FE)",
              top: `${10 + i * 15}%`,
              left: i % 2 === 0 ? `${5 + i * 8}%` : `${65 - i * 5}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${4 + i}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
