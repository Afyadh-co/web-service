import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-950 pt-12 sm:pt-16 pb-6 sm:pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Company Info */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-xl sm:text-2xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              AC Cleaner Pro
            </h3>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Layanan pembersihan AC profesional yang mengutamakan kualitas dan kepuasan pelanggan sejak 2019.
            </p>
            {/* Social Media */}
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 hover:bg-blue-600 border border-gray-700 hover:border-blue-500 rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 hover:bg-blue-600 border border-gray-700 hover:border-blue-500 rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 hover:bg-blue-600 border border-gray-700 hover:border-blue-500 rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-lg sm:text-xl text-blue-300">Navigasi</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm sm:text-base text-gray-400 hover:text-blue-400 transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-gray-400 hover:text-blue-400 transition-colors">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-gray-400 hover:text-blue-400 transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-gray-400 hover:text-blue-400 transition-colors">
                  Galeri
                </a>
              </li>
              <li>
                <a href="#form-section" className="text-sm sm:text-base text-gray-400 hover:text-blue-400 transition-colors">
                  Daftar Layanan
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-lg sm:text-xl text-blue-300">Kontak Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm sm:text-base">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <a href="tel:+62895374974040" className="hover:text-blue-400 transition-colors">
                    +62 812-3456-7890
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm sm:text-base">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <a href="mailto:info@accleanerpro.com" className="hover:text-blue-400 transition-colors break-all">
                    info@accleanerpro.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm sm:text-base">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  Jakarta, Indonesia
                </div>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-lg sm:text-xl text-blue-300">Jam Operasional</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm sm:text-base">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <p>Senin - Jumat</p>
                  <p className="text-gray-500 text-xs sm:text-sm">08:00 - 18:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm sm:text-base">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <p>Sabtu - Minggu</p>
                  <p className="text-gray-500 text-xs sm:text-sm">09:00 - 17:00</p>
                </div>
              </li>
            </ul>
            <div className="pt-2 px-3 py-2 sm:px-4 sm:py-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-xs sm:text-sm">Layanan Darurat 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left text-xs sm:text-base">
              &copy; {currentYear} AC Cleaner Pro. All rights reserved.
            </p>
            <div className="flex gap-4 sm:gap-6 text-gray-400 text-xs sm:text-base">
              <a href="#" className="hover:text-blue-400 transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}