import { useState, useEffect } from 'react';
import { Menu, X, Phone, Wrench } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  const handleWhatsApp = () => {
    const whatsappNumber = '62895374974040';
    const message = 'Halo, saya tertarik dengan layanan pembersihan AC Anda';
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const navLinks = [
    { name: 'Beranda', id: 'hero-section' },
    { name: 'Layanan', id: 'services-section' },
    { name: 'Tentang', id: 'about-section' },
    { name: 'Galeri', id: 'gallery-section' },
    { name: 'Area', id: 'coverage-section' },
    { name: 'Daftar', id: 'form-section' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-gray-950/98 backdrop-blur-xl border-b border-gray-800 shadow-lg shadow-black/20'
          : 'bg-gray-950/90 backdrop-blur-md border-b border-gray-800/50'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero-section')}
            className="flex items-center gap-2 group z-10"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-linear-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/30">
              <Wrench className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="text-lg sm:text-xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent hidden sm:block">
              AC Cleaner Pro
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="px-4 py-2 text-gray-300 hover:text-blue-400 hover:bg-gray-800/50 rounded-lg transition-all duration-300"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* CTA Button Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={handleWhatsApp}
              className="px-6 py-2.5 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg shadow-blue-500/20"
            >
              <Phone className="w-4 h-4" />
              <span>Hubungi Kami</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-100 hover:text-blue-400 bg-gray-800/50 hover:bg-gray-800 rounded-lg transition-all z-10"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-6 pt-2 border-t border-gray-700 mt-2 bg-gray-950/95 backdrop-blur-lg rounded-b-lg">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="px-4 py-3 text-left text-gray-100 hover:text-blue-400 hover:bg-gray-800 rounded-lg transition-all duration-300"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={handleWhatsApp}
                className="mt-2 px-4 py-3 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
              >
                <Phone className="w-4 h-4" />
                <span>Hubungi Kami</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}