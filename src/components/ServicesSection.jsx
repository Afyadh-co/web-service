import { Snowflake, Droplets, Shield, Clock, Award, ThumbsUp } from 'lucide-react';

const services = [
  {
    icon: Snowflake,
    title: 'Pembersihan Menyeluruh',
    description: 'Pembersihan komponen AC secara menyeluruh termasuk filter, evaporator, dan blower untuk hasil maksimal.'
  },
  {
    icon: Droplets,
    title: 'Cuci Evaporator & Filter',
    description: 'Pencucian evaporator dan filter dengan cairan khusus untuk menghilangkan kotoran dan bakteri.'
  },
  {
    icon: Shield,
    title: 'Sterilisasi Anti Bakteri',
    description: 'Penyemprotan cairan anti bakteri dan anti jamur untuk udara yang lebih sehat dan bersih.'
  },
  {
    icon: Clock,
    title: 'Layanan Cepat',
    description: 'Pengerjaan cepat dan efisien, rata-rata 45-60 menit per unit AC dengan hasil profesional.'
  },
  {
    icon: Award,
    title: 'Garansi Layanan',
    description: 'Garansi kebersihan dan kepuasan pelanggan. Kami pastikan AC Anda berfungsi optimal.'
  },
  {
    icon: ThumbsUp,
    title: 'Harga Terjangkau',
    description: 'Harga kompetitif dengan kualitas terjamin. Hemat listrik hingga 30% setelah pembersihan.'
  }
];

export default function ServicesSection() {
  return (
    <section id="services-section" className="relative py-20 lg:py-32 bg-gray-900 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(59, 130, 246) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-px-3 py-2 sm:px-4 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
            <span className="text-blue-400 text-sm sm:text-base">Layanan Kami</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent px-4">
            Apa Yang Anda Dapatkan
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
            Layanan pembersihan AC profesional dengan standar kualitas terbaik
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-5 sm:p-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:border-blue-500/50 hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div className="mb-4 w-12 h-12 sm:w-14 sm:h-14 bg-linear-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl mb-2 text-blue-300 group-hover:text-blue-200 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 text-center px-4">
          <p className="text-sm sm:text-base text-gray-400 mb-6">
            Dapatkan konsultasi gratis dan penawaran terbaik untuk kebutuhan AC Anda
          </p>
          <button
            onClick={() => {
              const whatsappNumber = '62895374974040';
              const message = 'Halo, saya ingin konsultasi tentang layanan pembersihan AC';
              window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
            }}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 text-sm sm:text-base"
          >
            Konsultasi Gratis
          </button>
        </div>
      </div>

      {/* Slanted divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative w-full h-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-gray-950"></path>
        </svg>
      </div>
    </section>
  );
}