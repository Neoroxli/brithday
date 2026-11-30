/**
 * Stage5Wishes.jsx — Tahap 5: Lentera Harapan (Terintegrasi /api/wishes) & Balas Ucapan
 * - Memuat maksimal 20 harapan terbaru dari GET /api/wishes
 * - Mengirim harapan baru via POST /api/wishes (status 201)
 * - Animasi lentera bercahaya lavender/emas terbang ke atas membawa teks harapan
 * - Fallback error handling: jika API gagal dihubungi (offline / belum setup env),
 *   animasi lentera tetap terbang dan notifikasi ringan ditampilkan tanpa crash.
 * - Tombol "Balas Ucapan" ke https://wa.me/[whatsappNumber]?text=[encoded]
 */
import { useState, useEffect, useCallback } from "react";
import {
  Send,
  Sparkles,
  MessageCircle,
  RotateCcw,
  Loader2,
  Info,
} from "lucide-react";

export default function Stage5Wishes({
  config,
  onPlayChime,
  onTriggerConfetti,
  onRestart,
}) {
  const [wishInput, setWishInput] = useState("");
  const [wishes, setWishes] = useState([]);
  const [flyingLanterns, setFlyingLanterns] = useState([]);
  const [isLoadingWishes, setIsLoadingWishes] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [noticeMsg, setNoticeMsg] = useState("");

  const recipientName = config.recipientName?.trim() || "Kamu";
  const senderName = config.senderName?.trim() || "Pengirim";
  const age = config.age || 25;

  // Format nomor WhatsApp (hanya digit, ubah awalan 0 menjadi 62)
  const cleanWaNumber = (() => {
    const digits = String(config.whatsappNumber || "").replace(/\D/g, "");
    if (digits.startsWith("0")) return `62${digits.slice(1)}`;
    return digits || "6282198138971";
  })();

  // const whatsappMessage = `Halo ${senderName}! Terima kasih banyak ya atas kejutan ulang tahun ke-${age} untuk ${recipientName} 💜✨`;
  const whatsappMessage = `Halo Kak! Terima kasih banyak ya atas kejutan ulang tahun ke-${age} yang sudah dibuat ❤️`;
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  // ── Handler Async: GET /api/wishes ──
  const loadWishes = useCallback(async () => {
    setIsLoadingWishes(true);
    try {
      const response = await fetch("/api/wishes");
      const contentType = response.headers.get("content-type") || "";

      if (!response.ok || !contentType.includes("application/json")) {
        throw new Error("API_UNAVAILABLE");
      }

      const payload = await response.json();
      const list = Array.isArray(payload) ? payload : payload.data;
      if (Array.isArray(list)) {
        setWishes(list);
      }
    } catch {
      // Fallback aman: tidak crash saat offline atau belum setup MongoDB env
      setNoticeMsg(
        "Mode offline: daftar harapan tersimpan sementara di sesi ini.",
      );
    } finally {
      setIsLoadingWishes(false);
    }
  }, []);

  useEffect(() => {
    loadWishes();
  }, [loadWishes]);

  // ── Memunculkan animasi lentera terbang ke atas ──
  function spawnFlyingLantern(text) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const leftPercent = 18 + Math.random() * 52;

    setFlyingLanterns((prev) => [...prev, { id, text, leftPercent }]);

    setTimeout(() => {
      setFlyingLanterns((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  }

  // ── Handler Async: POST /api/wishes dengan fallback lokal ──
  async function submitWish(wishText) {
    const trimmed = wishText.trim();
    const localWish = {
      _id: `local-${Date.now()}`,
      recipientName,
      wishText: trimmed,
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientName,
          wishText: trimmed,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      const isJson = contentType.includes("application/json");
      const payload = isJson ? await response.json() : null;

      // Validasi input ditolak server (400 Bad Request)
      if (response.status === 400) {
        return {
          validationError: payload?.error || "Teks harapan tidak valid.",
        };
      }

      if (response.status === 201 && payload?.data) {
        return { wish: payload.data, persisted: true };
      }

      // Server error / endpoint belum tersedia -> fallback lokal
      return { wish: localWish, persisted: false };
    } catch {
      // Offline / network error -> fallback lokal
      return { wish: localWish, persisted: false };
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = wishInput.trim();
    if (!trimmed) {
      setErrorMsg("Tuliskan harapanmu terlebih dahulu ya ✨");
      return;
    }

    setErrorMsg("");
    setNoticeMsg("");
    setIsSubmitting(true);

    try {
      const result = await submitWish(trimmed);

      if (result.validationError) {
        setErrorMsg(result.validationError);
        return;
      }

      setWishes((prev) => [result.wish, ...prev]);
      setWishInput("");

      // Animasi lentera tetap terbang baik saat tersimpan ke DB maupun fallback
      spawnFlyingLantern(trimmed);
      onPlayChime?.();
      onTriggerConfetti?.({
        mode: "rain",
        count: 60,
        duration: 2400,
        shape: "mixed",
      });

      if (!result.persisted) {
        setNoticeMsg(
          "Server database belum terhubung — lentera tetap diterbangkan & disimpan sementara.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  function formatTime(isoStr) {
    try {
      return new Date(isoStr).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return "";
    }
  }

  return (
    <section className="relative min-h-[calc(100dvh-84px)] flex flex-col justify-between px-5 py-6 gap-5 overflow-hidden animate-fade-slide-up">
      {/* Layer Animasi Lentera Terbang ke Langit */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] overflow-hidden z-30"
      >
        {flyingLanterns.map((lantern) => (
          <div
            key={lantern.id}
            className="absolute bottom-24 flex flex-col items-center animate-lantern-rise"
            style={{ left: `${lantern.leftPercent}%` }}
          >
            {/* Lentera Bercahaya Lavender & Emas */}
            <div className="relative w-16 h-20 rounded-t-3xl rounded-b-xl bg-gradient-to-b from-amber-100 via-lavender-200 to-amber-200 border border-amber-300/80 shadow-[0_0_24px_rgba(253,230,138,0.85),0_0_16px_rgba(167,139,250,0.5)] flex flex-col items-center justify-center px-1.5 text-center">
              <div className="w-5 h-5 rounded-full bg-amber-300/80 blur-[3px] absolute bottom-2" />
              <span className="relative z-10 text-[9px] font-bold text-lavender-900 line-clamp-2 leading-tight">
                {lantern.text}
              </span>
            </div>
            <div className="w-6 h-1.5 bg-amber-400/90 rounded-b-md" />
          </div>
        ))}
      </div>

      {/* Konten Utama */}
      <div className="space-y-4 relative z-10">
        {/* Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-lavender-200 shadow-card">
            <Sparkles size={13} className="text-amber-500 animate-twinkle" />
            <span className="text-xs font-semibold text-lavender-900">
              Lentera Harapan
            </span>
          </div>
          <h2 className="text-xl font-bold text-lavender-900">
            Terbangkan Harapanmu, {recipientName} 🏮
          </h2>
          <p className="text-xs text-slate-600 max-w-[300px] mx-auto">
            Tulis doa atau harapan terbaikmu di usia {age} tahun, lalu kirim ke
            langit malam.
          </p>
        </div>

        {/* Notifikasi Ringan Fallback API */}
        {noticeMsg && (
          <div
            role="status"
            className="flex items-start gap-2 px-3.5 py-2.5 rounded-2xl bg-lavender-100/90 border border-lavender-300/80 text-lavender-900 text-xs shadow-sm animate-fade-in"
          >
            <Info size={14} className="shrink-0 mt-0.5 text-lavender-700" />
            <span>{noticeMsg}</span>
          </div>
        )}

        {/* Form Input Harapan */}
        <form onSubmit={handleSubmit} className="card-lavender p-4 space-y-3">
          <label
            htmlFor="wish-input"
            className="block text-xs font-semibold text-lavender-900"
          >
            Harapan Ulang Tahunmu
          </label>
          <textarea
            id="wish-input"
            rows={3}
            maxLength={240}
            value={wishInput}
            onChange={(e) => {
              setWishInput(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
            placeholder="Contoh: Semoga tahun ini selalu sehat, bahagia, dan semua impian tercapai..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-lavender-200 bg-lavender-50/80 text-sm text-slate-800 placeholder:text-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-400 resize-none"
          />

          {errorMsg && (
            <p className="text-xs font-medium text-rose-600">{errorMsg}</p>
          )}

          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-lavender-600">
              {wishInput.length}/240 karakter
            </span>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary px-4 py-2.5 text-xs sm:text-sm flex items-center gap-2 disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Mengirim...</span>
                </>
              ) : (
                <>
                  <Send size={15} />
                  <span>Terbangkan Lentera</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Daftar Harapan */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-lavender-900 uppercase tracking-wider">
              Daftar Harapan ({wishes.length})
            </h3>
            {isLoadingWishes && (
              <span className="text-[11px] text-lavender-600 flex items-center gap-1">
                <Loader2 size={11} className="animate-spin" />
                Memuat...
              </span>
            )}
          </div>

          {wishes.length === 0 ? (
            <div className="card-lavender p-4 text-center text-xs text-slate-500">
              Belum ada harapan yang diterbangkan. Jadilah yang pertama menulis
              harapan di atas ✨
            </div>
          ) : (
            <ul className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {wishes.map((item) => (
                <li
                  key={item._id}
                  className="bg-white/85 backdrop-blur-sm rounded-2xl p-3.5 border border-lavender-200/80 shadow-card animate-fade-slide-up"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="text-lg leading-none mt-0.5"
                      aria-hidden="true"
                    >
                      🏮
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed break-words">
                        {item.wishText}
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-lavender-600 font-medium">
                        <span>Untuk {item.recipientName || recipientName}</span>
                        {item.createdAt && (
                          <span>{formatTime(item.createdAt)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Tombol Balas Ucapan WhatsApp & Putar Ulang */}
      <div className="space-y-2.5 pt-2 pb-3 relative z-10">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 text-sm"
        >
          <MessageCircle size={18} />
          <span>Balas Ucapan</span>
        </a>

        <button
          type="button"
          onClick={onRestart}
          className="w-full btn-secondary flex items-center justify-center gap-2 py-3 text-xs sm:text-sm"
        >
          <RotateCcw size={15} />
          <span>Putar Ulang Kejutan</span>
        </button>
      </div>
    </section>
  );
}
