import { CheckCircle2, Users, Target, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function AboutSection() {
  return (
    <section id="about-section" className="relative py-20 lg:py-32 bg-gray-950 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1649711895336-20ff39db62f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25lciUyMGNsZWFuaW5nfGVufDF8fHx8MTc2NTI3MDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Air Conditioner Cleaning"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-transparent to-transparent"></div>
            </div>

            {/* Floating stats */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 lg:-right-12 p-4 sm:p-6 bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-xl shadow-xl">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">500+</div>
                  <div className="text-gray-400 text-xs sm:text-base">Pelanggan Puas</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
            <div className="inline-px-3 py-2 sm:px-4 bg-blue-500/10 border border-blue-500/20 rounded-full">
              <span className="text-blue-400 text-sm sm:text-base">Tentang Kami</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Mengapa Memilih Kami?
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Kami adalah tim profesional yang berdedikasi dalam memberikan layanan pembersihan AC terbaik. 
              Dengan pengalaman lebih dari 5 tahun, kami telah melayani ratusan pelanggan dengan kepuasan 100%.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3 sm:gap-4">
                <div className="shrink-0 w-5 h-5 sm:w-6 sm:h-6 mt-1">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl mb-1 text-blue-300">Tenaga Ahli Bersertifikat</h3>
                  <p className="text-sm sm:text-base text-gray-400">
                    Teknisi kami terlatih dan bersertifikat dengan pengalaman bertahun-tahun di bidang AC.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="shrink-0 w-5 h-5 sm:w-6 sm:h-6 mt-1">
                  <Target className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl mb-1 text-cyan-300">Peralatan Modern</h3>
                  <p className="text-sm sm:text-base text-gray-400">
                    Menggunakan peralatan dan cairan pembersih berkualitas tinggi yang aman dan ramah lingkungan.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="shrink-0 w-5 h-5 sm:w-6 sm:h-6 mt-1">
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl mb-1 text-blue-300">Kepuasan Pelanggan</h3>
                  <p className="text-sm sm:text-base text-gray-400">
                    Komitmen kami adalah kepuasan Anda. Jika tidak puas, kami akan kembali membersihkan tanpa biaya tambahan.
                  </p>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="pt-4 sm:pt-6 border-t border-gray-800">
              <p className="text-sm sm:text-base text-gray-400 italic">
                "Visi kami adalah menjadi penyedia layanan pembersihan AC terpercaya yang mengutamakan 
                kualitas, kejujuran, dan kepuasan pelanggan."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative w-full h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="fill-gray-900"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" className="fill-gray-900"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="fill-gray-900"></path>
        </svg>
      </div>
    </section>
  );
}