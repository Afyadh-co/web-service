import { MapPin, CheckCircle } from 'lucide-react';

const areas = [
  { name: 'Jakarta Pusat', available: true },
  { name: 'Jakarta Selatan', available: true },
  { name: 'Jakarta Timur', available: true },
  { name: 'Jakarta Barat', available: true },
  { name: 'Jakarta Utara', available: true },
  { name: 'Tangerang', available: true },
  { name: 'Tangerang Selatan', available: true },
  { name: 'Bekasi', available: true },
  { name: 'Depok', available: true },
  { name: 'Bogor', available: true },
];

export default function CoverageSection() {
  return (
    <section id="coverage-section" className="relative py-20 lg:py-32 bg-gray-950 overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-blue-500/10 to-transparent"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div className="space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 bg-blue-500/10 border border-blue-500/20 rounded-full">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-sm sm:text-base">Jangkauan Layanan</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Area Layanan Kami
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Kami melayani berbagai wilayah di Jabodetabek dengan cepat dan profesional. 
              Tim kami siap datang ke lokasi Anda sesuai jadwal yang telah disepakati.
            </p>

            {/* Coverage Areas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-6">
              {areas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 sm:p-4 bg-gray-900/50 border border-gray-800 rounded-lg hover:border-blue-500/50 transition-all duration-300"
                >
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0" />
                  <span className="text-sm sm:text-base text-gray-300">{area.name}</span>
                </div>
              ))}
            </div>

            {/* Additional info */}
            <div className="pt-4 sm:pt-6 space-y-4">
              <div className="p-3 sm:p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-sm sm:text-base text-blue-300">
                  <span className="font-semibold">Info:</span> Area di luar daftar? Hubungi kami untuk konfirmasi ketersediaan layanan.
                </p>
              </div>
            </div>
          </div>

          {/* Right - Map illustration */}
          <div className="relative">
            <div className="relative p-6 sm:p-8 bg-linear-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl shadow-2xl">
              {/* Map grid */}
              <div className="aspect-square relative overflow-hidden rounded-xl bg-gray-950">
                {/* Grid pattern */}
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(to right, rgb(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgb(59, 130, 246, 0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }}></div>

                {/* Center marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="relative">
                    {/* Pulse rings */}
                    <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20"></div>
                    <div className="absolute inset-0 bg-blue-500 rounded-full animate-pulse opacity-30"></div>
                    
                    {/* Main pin */}
                    <div className="relative w-16 h-16 bg-linear-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/50">
                      <MapPin className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                {/* Coverage radius circles */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-blue-500/30 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-blue-500/20 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-blue-500/10 rounded-full"></div>

                {/* Random location dots */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 animate-pulse"></div>
                <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-3 sm:p-4 bg-gray-950/50 rounded-lg border border-gray-800">
                  <div className="text-xl sm:text-2xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">10+</div>
                  <div className="text-gray-400 text-xs sm:text-base">Area Layanan</div>
                </div>
                <div className="p-3 sm:p-4 bg-gray-950/50 rounded-lg border border-gray-800">
                  <div className="text-xl sm:text-2xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">24/7</div>
                  <div className="text-gray-400 text-xs sm:text-base">Siap Melayani</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tilt divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative w-full h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-gray-900"></path>
        </svg>
      </div>
    </section>
  );
}