/**
 * EditNameModal.jsx — Modal "Edit Nama" real-time
 * Mengubah recipientName, age, senderName, dan whatsappNumber
 * secara langsung (real-time) di React state.
 */
import { X, Check, RotateCcw } from 'lucide-react';
import { DEFAULT_CONFIG } from '../config/defaultConfig.js';

export default function EditNameModal({ isOpen, config, onChangeConfig, onClose }) {
  if (!isOpen) return null;

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === 'age') {
      const parsed = value === '' ? '' : Math.max(1, Math.min(120, Number(value)));
      onChangeConfig({ ...config, age: parsed });
      return;
    }

    if (name === 'whatsappNumber') {
      const digitsOnly = value.replace(/\D/g, '');
      onChangeConfig({ ...config, whatsappNumber: digitsOnly });
      return;
    }

    onChangeConfig({ ...config, [name]: value });
  }

  function handleResetDefault() {
    onChangeConfig({
      ...config,
      recipientName: DEFAULT_CONFIG.recipientName,
      age: DEFAULT_CONFIG.age,
      senderName: DEFAULT_CONFIG.senderName,
      whatsappNumber: DEFAULT_CONFIG.whatsappNumber,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-lavender-900/25 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-3xl shadow-lavender-lg p-6 pb-8 animate-fade-slide-up border border-lavender-200">
        {/* Header */}
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-lg font-bold text-lavender-900">Edit Personalisasi</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="p-2 rounded-full hover:bg-lavender-100 active:scale-90 transition-all"
          >
            <X size={18} className="text-lavender-600" />
          </button>
        </div>
        <p className="text-xs text-slate-500 mb-5">
          Perubahan langsung diterapkan secara real-time di seluruh tahap.
        </p>

        {/* Form */}
        <div className="space-y-4">
          <Field
            label="Nama Penerima"
            name="recipientName"
            value={config.recipientName}
            onChange={handleChange}
            placeholder="cth. Indry"
          />
          <Field
            label="Usia Baru"
            name="age"
            type="number"
            value={config.age}
            onChange={handleChange}
            placeholder="cth. 25"
            min={1}
            max={120}
          />
          <Field
            label="Nama Pengirim"
            name="senderName"
            value={config.senderName}
            onChange={handleChange}
            placeholder="cth. Seseorang yang Peduli"
          />
          <Field
            label="Nomor WhatsApp (awalan 62)"
            name="whatsappNumber"
            type="tel"
            value={config.whatsappNumber}
            onChange={handleChange}
            placeholder="cth. 6281234567890"
          />
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2.5 mt-6">
          <button
            type="button"
            onClick={handleResetDefault}
            className="btn-secondary flex items-center justify-center gap-1.5 text-sm"
            title="Kembalikan ke data bawaan"
          >
            <RotateCcw size={15} />
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm"
          >
            <Check size={16} />
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, type = 'text', value, onChange, placeholder, min, max }) {
  return (
    <div>
      <label
        htmlFor={`edit-${name}`}
        className="block text-xs font-semibold text-lavender-900 mb-1.5"
      >
        {label}
      </label>
      <input
        id={`edit-${name}`}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        max={max}
        className="w-full px-4 py-2.5 rounded-xl border border-lavender-200 bg-lavender-50
                   text-slate-800 text-sm
                   focus:outline-none focus:ring-2 focus:ring-lavender-400 focus:border-transparent
                   placeholder:text-lavender-300 transition-all"
      />
    </div>
  );
}
