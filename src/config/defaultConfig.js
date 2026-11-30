/**
 * DEFAULT_CONFIG – Data personalisasi bawaan aplikasi.
 * Dapat diubah secara real-time melalui modal "Edit Nama".
 */
export const DEFAULT_CONFIG = {
  recipientName: "Eka Indrysari",
  age: 27,
  senderName: "Ruslan",
  whatsappNumber: "6282198138971",
  letterText: `Hei, Indry...

Di hari yang istimewa ini, aku ingin kamu tahu betapa berartinya kehadiranmu. Setiap tawa, setiap cerita, setiap momen yang kita lewati bersama — semuanya menjadi kenangan yang aku simpan dengan hangat di hati.

Semoga di usiamu yang baru ini, hidupmu dipenuhi dengan kebahagiaan yang berlimpah, kesehatan yang terjaga, dan semua impian yang selama ini kamu kejar akhirnya menjadi kenyataan.

Teruslah bersinar, teruslah menjadi dirimu yang luar biasa. Karena dunia ini jauh lebih indah dengan kehadiranmu di dalamnya. 🌟

Dengan segenap cinta dan doa tulus,`,
  specialGiftMessage:
    "Sebuah pelukan hangat dan doa tulus yang tak ternilai harganya — khusus untukmu! 💜",
};

/**
 * MEMORIES_DATA – Array kenangan bergaya Polaroid untuk Tahap 3.
 * Setiap item memiliki ilustrasi SVG/emoji, tanggal, judul, dan pesan rahasia.
 */
export const MEMORIES_DATA = [
  {
    id: 1,
    date: "2023-03-15",
    title: "Refreshing Bersama",
    theme: "adventure",
    // Warna tema kartu: ungu muda pastel
    themeColor: "#EDE9FE",
    accentColor: "#A78BFA",
    icon: "💕",
    illustration: "/image/img_1.jpg",
    secretNote:
      "Ingat saat kita nyasar tapi malah nemu kedai es krim paling enak? Best day ever! 🍦",
  },
  {
    id: 2,
    date: "2023-07-04",
    title: "Momen Olahraga Bareng",
    theme: "joy",
    themeColor: "#FDF4FF",
    accentColor: "#C084FC",
    icon: "❤️",
    illustration: "/image/img_2.jpg",
    secretNote:
      "Tawa kamu itu menular banget, sampai aku ikut ngakak tanpa tau kenapa 😄",
  },
  {
    id: 3,
    date: "2023-12-24",
    title: "Malam Bintang Kita",
    theme: "stargazing",
    themeColor: "#F5F3FF",
    accentColor: "#8B5CF6",
    icon: "😍",
    illustration: "/image/img_3.jpg",
    secretNote:
      "Memandang bintang bersamamu, rasanya dunia jadi lebih tenang dan indah 🌙",
  },
  {
    id: 4,
    date: "2024-02-14",
    title: "Hari yang Manis",
    theme: "sweet",
    themeColor: "#FFF1FE",
    accentColor: "#D946EF",
    icon: "🥰😘",
    illustration: "/image/img_4.jpg",
    secretNote: "Semoga setiap harimu seindah bunga sakura yang bermekaran 🌺",
  },
];
