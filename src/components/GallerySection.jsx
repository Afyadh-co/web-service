import { ImageWithFallback } from './figma/ImageWithFallback';
import { Camera } from 'lucide-react';

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1761393535162-c795ede7b5c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBQyUyMG1haW50ZW5hbmNlJTIwd29ya3xlbnwxfHx8fDE3NjUyNzAwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Pembersihan Evaporator',
    description: 'Proses pembersihan evaporator AC'
  },
  {
    url: 'https://images.unsplash.com/photo-1599949104055-2d04026aee1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobmljaWFuJTIwd29ya2luZyUyMEFDfGVufDF8fHx8MTc2NTI3MDA3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Teknisi Profesional',
    description: 'Tim teknisi kami sedang bekerja'
  },
  {
    url: 'https://images.unsplash.com/photo-1758774522618-6997310e9638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25pbmclMjBzZXJ2aWNlfGVufDF8fHx8MTc2NTI3MDA3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Layanan AC',
    description: 'Perawatan menyeluruh unit AC'
  },
  {
    url: 'https://images.unsplash.com/photo-1649711895336-20ff39db62f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGFpciUyMGNvbmRpdGlvbmVyfGVufDF8fHx8MTc2NTI3MDA3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Hasil Bersih',
    description: 'AC bersih dan siap digunakan'
  },
  {
    url: 'https://images.unsplash.com/photo-1581166418878-11f0dde922c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIVkFDJTIwdGVjaG5pY2lhbiUyMHRvb2xzfGVufDF8fHx8MTc2NTI3MDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Peralatan Lengkap',
    description: 'Peralatan modern dan profesional'
  },
  {
    url: 'https://images.unsplash.com/photo-1649711895336-20ff39db62f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25lciUyMGNsZWFuaW5nfGVufDF8fHx8MTc2NTI3MDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Proses Cuci AC',
    description: 'Pembersihan detail komponen AC'
  }
];

export default function GallerySection() {
  return (
    <section id="gallery-section" className="relative py-20 lg:py-32 bg-gray-900 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, rgb(59, 130, 246) 1px, transparent 1px), linear-gradient(to bottom, rgb(59, 130, 246) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
            <Camera className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm sm:text-base">Galeri Dokumentasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent px-4">
            Portfolio Pekerjaan Kami
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
            Lihat hasil kerja profesional kami dalam membersihkan berbagai unit AC
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl border border-gray-800 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-gray-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 w-full">
                  <h3 className="text-xl text-blue-300 mb-2">{image.title}</h3>
                  <p className="text-gray-400">{image.description}</p>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-linear-to-br from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom text */}
        <div className="mt-8 sm:mt-12 text-center px-4">
          <p className="text-sm sm:text-base text-gray-400">
            Setiap pekerjaan kami dokumentasikan dengan baik untuk transparansi dan kualitas terjamin
          </p>
        </div>
      </div>

      {/* Triangle divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative w-full h-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 0L0 0 598.97 114.72 1200 0z" className="fill-gray-950"></path>
        </svg>
      </div>
    </section>
  );
}