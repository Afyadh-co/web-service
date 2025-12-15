import { useState } from 'react';
import { Send, User, Phone, MapPin, MessageSquare, Calendar, Home } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    acType: '',
    acCount: '1',
    preferredDate: '',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const whatsappNumber = '62895374974040'; // Ganti dengan nomor WhatsApp Anda
    const message = `*PENDAFTARAN LAYANAN AC*\n\n` +
      `Nama: ${formData.name}\n` +
      `No HP: ${formData.phone}\n` +
      `Alamat: ${formData.address}\n` +
      `Jenis AC: ${formData.acType}\n` +
      `Jumlah Unit: ${formData.acCount}\n` +
      `Tanggal Preferensi: ${formData.preferredDate}\n` +
      `Catatan Tambahan: ${formData.notes || '-'}\n\n` +
      `Terima kasih!`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="form-section" className="relative py-20 lg:py-32 bg-gray-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-linear-to-b from-gray-900 via-gray-900 to-gray-950"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-linear-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
              <Send className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-sm sm:text-base">Daftar Sekarang</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent px-4">
              Form Pendaftaran Layanan
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 px-4">
              Isi formulir di bawah ini dan pesan langsung via WhatsApp
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="p-6 sm:p-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl space-y-5 sm:space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="mb-2 text-gray-300 flex items-center gap-2 text-sm sm:text-base">
                  <User className="w-4 h-4 text-blue-400" />
                  Nama Lengkap <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm sm:text-base"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="mb-2 text-gray-300 flex items-center gap-2 text-sm sm:text-base">
                  <Phone className="w-4 h-4 text-blue-400" />
                  Nomor HP/WhatsApp <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm sm:text-base"
                  placeholder="08xxxxxxxxxx"
                />
              </div>

              {/* Address */}
              <div>
                <label htmlFor="address" className="mb-2 text-gray-300 flex items-center gap-2 text-sm sm:text-base">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  Alamat Lengkap <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm sm:text-base"
                  placeholder="Jl. Contoh No. 123, Kelurahan, Kecamatan, Kota"
                />
              </div>

              {/* AC Type */}
              <div>
                <label htmlFor="acType" className="mb-2 text-gray-300 flex items-center gap-2 text-sm sm:text-base">
                  <Home className="w-4 h-4 text-blue-400" />
                  Jenis AC <span className="text-red-400">*</span>
                </label>
                <select
                  id="acType"
                  name="acType"
                  required
                  value={formData.acType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm sm:text-base"
                >
                  <option value="">Pilih jenis AC</option>
                  <option value="Split Wall">Split Wall</option>
                  <option value="Split Duct/Cassette">Split Duct/Cassette</option>
                  <option value="Standing Floor">Standing Floor</option>
                  <option value="Window">Window</option>
                  <option value="Central">Central</option>
                </select>
              </div>

              {/* AC Count */}
              <div>
                <label htmlFor="acCount" className="mb-2 text-gray-300 flex items-center gap-2 text-sm sm:text-base">
                  <Home className="w-4 h-4 text-blue-400" />
                  Jumlah Unit AC <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  id="acCount"
                  name="acCount"
                  min="1"
                  required
                  value={formData.acCount}
                  onChange={handleChange}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm sm:text-base"
                  placeholder="1"
                />
              </div>

              {/* Preferred Date */}
              <div>
                <label htmlFor="preferredDate" className="mb-2 text-gray-300 flex items-center gap-2 text-sm sm:text-base">
                  <Calendar className="w-4 h-4 text-blue-400" />
                  Tanggal Preferensi
                </label>
                <input
                  type="date"
                  id="preferredDate"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm sm:text-base"
                />
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className="mb-2 text-gray-300 flex items-center gap-2 text-sm sm:text-base">
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  Catatan Tambahan
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none text-sm sm:text-base"
                  placeholder="Masalah AC, kondisi khusus, atau permintaan tambahan..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 sm:py-4 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 group text-sm sm:text-base"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                <span className="sm:text-lg">Kirim via WhatsApp</span>
              </button>

              <p className="text-center text-gray-400 text-xs sm:text-base">
                Formulir akan dikirim langsung ke WhatsApp kami untuk proses lebih lanjut
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative w-full h-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-gray-950"></path>
        </svg>
      </div>
    </section>
  );
}