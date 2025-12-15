import { Phone, Wrench } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function HeroSection() {
  const whatsappNumber = '62895374974040'; // Ganti dengan nomor WhatsApp Anda
  const whatsappMessage = 'Halo, saya tertarik dengan layanan pembersihan AC Anda';

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="hero-section" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-950 via-gray-950 to-gray-950"></div>
      
      {/* Animated particles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-cyan-500 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center pt-20 lg:pt-0">
          {/* Left side - Content */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 bg-blue-500/10 border border-blue-500/20 rounded-full">
              <Wrench className="w-4 h-4 text-blue-400 shrink-0" />
              <span className="text-blue-400 text-sm sm:text-base">Layanan Profesional</span>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
                Pembersihan AC Profesional
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-400">
                Udara Bersih, Hidup Lebih Sehat
              </p>
            </div>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Kami adalah layanan pembersihan AC profesional yang berpengalaman lebih dari 5 tahun. 
              Dengan tenaga ahli terlatih dan peralatan modern, kami siap membuat AC Anda bersih, 
              sejuk, dan awet seperti baru.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={handleWhatsAppClick}
                className="group px-6 sm:px-8 py-3 sm:py-4 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Pesan via WhatsApp</span>
              </button>

              <button
                onClick={() => document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-all duration-300 text-sm sm:text-base"
              >
                Daftar Layanan
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-gray-800">
              <div>
                <div className="text-2xl sm:text-3xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">5+</div>
                <div className="text-gray-400 text-xs sm:text-base">Tahun</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">500+</div>
                <div className="text-gray-400 text-xs sm:text-base">Pelanggan</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">100%</div>
                <div className="text-gray-400 text-xs sm:text-base">Puas</div>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 blur-3xl"></div>
              
              {/* Image container */}
              <div className="relative h-full rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1581166418878-11f0dde922c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIVkFDJTIwdGVjaG5pY2lhbiUyMHRvb2xzfGVufDF8fHx8MTc2NTI3MDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="AC Technician with Tools"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-transparent to-transparent"></div>
              </div>

              {/* Floating badge */}
              <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 px-4 py-2 sm:px-6 sm:py-3 bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-xs sm:text-base">Siap Melayani</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative w-full h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-gray-900"></path>
        </svg>
      </div>
    </section>
  );
}