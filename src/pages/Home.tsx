import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Leaf, ShieldCheck, Users, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Home() {
  const [currentImage, setCurrentImage] = useState(0);
  const heroImages = [
    "/images/carousel-luxury-1.jpg",
    "/images/carousel-mansion-courtyard.jpg",
    "/images/carousel-luxury-3.jpg"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % heroImages.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0 bg-gray-900">
          <AnimatePresence>
            <motion.img
              key={currentImage}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              src={heroImages[currentImage]}
              alt="Beautiful stone pathway"
              className="w-full h-full object-cover absolute inset-0"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50 z-10" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[#00E65B] border border-white/20 text-xs font-semibold tracking-wide uppercase mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00E65B]"></div>
              Premium Quality Guaranteed
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              India's Finest <br />
              <span className="text-[#00E65B]">Paving Stones</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed max-w-xl">
              Experience the ultimate blend of durability and aesthetics with our premium range of natural and engineered paving solutions. Crafting spaces that last generations.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-[#00E65B] hover:bg-[#00CC52] transition-colors"
              >
                View Collection
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-base font-medium rounded-full text-white bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors"
              >
                Our Story
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 border-t border-white/20 pt-8">
              <div>
                <div className="text-2xl font-bold text-white">250+</div>
                <div className="text-xs text-gray-300 font-medium uppercase tracking-wider mt-1">Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">15+</div>
                <div className="text-xs text-gray-300 font-medium uppercase tracking-wider mt-1">Stone Types</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">10M+</div>
                <div className="text-xs text-gray-300 font-medium uppercase tracking-wider mt-1">Sq. Ft. Laid</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute inset-0 hidden md:flex items-center justify-between p-4 md:p-8 opacity-0 hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-none">
          <button
            onClick={prevImage}
            className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-colors border border-white/20 pointer-events-auto"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-colors border border-white/20 pointer-events-auto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-30">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImage(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${idx === currentImage ? 'bg-[#00E65B] w-8' : 'bg-white/50 hover:bg-white w-2'
                }`}
            />
          ))}
        </div>
      </section>

      {/* Product Categories */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Product Categories</h2>
              <p className="text-gray-600 max-w-2xl">Discover a diverse palette of textures and tones to elevate your architectural visions.</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center text-[#00E65B] font-medium hover:text-[#00CC52] transition-colors">
              Explore all materials <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {[
              { name: 'Sandstone', desc: 'Earthy, natural textures for classic landscapes', img: '/images/categories/sandstone-pavers.jpg' },
              { name: 'Cobblestone', desc: 'Historic European charm and extreme durability', img: '/images/categories/cobblestone.jpg' },
              { name: 'Granite', desc: 'Unmatched strength and timeless durability', img: '/images/categories/granite-pavers.jpg' },
              { name: 'Slate', desc: 'Rich, dark tones for dramatic accents', img: '/images/products/interlocking-slate-grey.jpg' },
            ].map((category, i) => (
              <Link
                to="/products"
                key={category.name}
                className="group cursor-pointer bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 block"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={category.img}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3 sm:p-6">
                  <h3 className="text-sm sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2 group-hover:text-[#00E65B] transition-colors">{category.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 line-clamp-2 md:line-clamp-none">{category.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="bg-[#111827] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">Versatile Applications</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Patios & Decks', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
              { name: 'Driveways', icon: 'M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z' },
              { name: 'Pool Surrounds', icon: 'M13 10V3L4 14h7v8l9-11h-7z' },
              { name: 'Commercial Plazas', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
            ].map((app, i) => (
              <div key={app.name} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-4 border border-gray-700 hover:border-[#00E65B] transition-colors cursor-pointer group">
                  <svg className="w-8 h-8 text-gray-400 group-hover:text-[#00E65B] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={app.icon} />
                  </svg>
                </div>
                <span className="text-sm font-medium">{app.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
              <p className="text-gray-600 text-lg">Masterpieces across India, showcasing excellence in every stone. Discover how our premium paving solutions transform spaces.</p>
            </div>
            <Link to="/products" className="inline-flex items-center text-[#00E65B] font-semibold hover:text-[#00CC52] transition-colors group">
              View All Projects <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Large Project */}
            <div className="lg:col-span-2 rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 min-h-[400px] lg:min-h-[600px]">
              <img src="/images/categories/interlocking-pavers.jpg" alt="Luxury Resort Pathway" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 text-[#00E65B] font-medium mb-3 text-sm tracking-wider uppercase">
                  <MapPin className="w-4 h-4" /> Goa, India
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Luxury Resort Pathway</h3>
                <p className="text-gray-300 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  Custom-cut basalt and interlocking pavers creating a seamless flow through this 5-star tropical resort.
                </p>
              </div>
            </div>

            {/* Right Side Stacked Projects */}
            <div className="flex flex-col gap-6">
              <div className="flex-1 rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 min-h-[250px]">
                <img src="/images/categories/granite-pavers.jpg" alt="Commercial Plaza" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-2 text-[#00E65B] font-medium mb-2 text-xs tracking-wider uppercase">
                    <MapPin className="w-3 h-3" /> Mumbai, India
                  </div>
                  <h3 className="text-xl font-bold text-white">Commercial Tech Plaza</h3>
                </div>
              </div>

              <div className="flex-1 rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 min-h-[250px]">
                <img src="/images/categories/cobblestone.jpg" alt="Heritage Estate" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-2 text-[#00E65B] font-medium mb-2 text-xs tracking-wider uppercase">
                    <MapPin className="w-3 h-3" /> Jaipur, India
                  </div>
                  <h3 className="text-xl font-bold text-white">Heritage Estate Driveway</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: ShieldCheck, title: 'High Durability', desc: 'Stones tested for weather resistance and heavy load.' },
                { icon: Users, title: 'Expert Advice', desc: 'Technical support from selection to installation.' },
                { icon: Leaf, title: 'Eco-Friendly', desc: 'Sustainably sourced and processed materials.' },
                { icon: CheckCircle2, title: 'Wide Variety', desc: 'Over 50+ textures and colors available.' },
              ].map((feature, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center mb-4">
                    <feature.icon className="w-5 h-5 text-[#00E65B]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Crafting Excellence Since 1998</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                For over two decades, Pavni Stones has been the preferred partner for architects, landscapers, and developers across India. Our state-of-the-art manufacturing facility ensures that every stone meets international standards of quality and precision.
              </p>
              <ul className="space-y-4 mb-8">
                {['Ethically Sourced Quarries', 'ISO 9001 Certified Processes', 'Pan-India Delivery Network'].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-[#00E65B] mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-[#00E65B] hover:bg-[#00CC52] transition-colors"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Trusted by the Best</h2>
          <div className="text-[#00E65B] mb-8 flex justify-center">
            <svg className="w-12 h-12 opacity-50" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <p className="text-2xl md:text-3xl font-medium text-gray-900 italic leading-snug mb-8">
            "Pavni Stones' commitment to quality and delivery timelines is unmatched. The sandstone we used for our resort project in Goa has aged beautifully and remains the highlight of the property."
          </p>
          <div>
            <div className="font-bold text-gray-900">Ar. Vikram Singh</div>
            <div className="text-sm text-gray-500">Lead Architect, VS & Associates</div>
          </div>
        </div>
      </section>
    </div>
  );
}
