import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Ruler, Palette, Dumbbell, Layers, CheckCircle2 } from 'lucide-react';

export default function ProductDetails() {
  const [mainImage, setMainImage] = useState('https://images.unsplash.com/photo-1743802969597-cded1a7356bd?auto=format&fit=crop&q=80&w=1200');
  const [isQuoteRequested, setIsQuoteRequested] = useState(false);

  const images = [
    'https://images.unsplash.com/photo-1743802969597-cded1a7356bd?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1762532729809-898bd0a7a5f4?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1604762537234-5cd2ed244d49?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1762033462515-82ef68f5841d?auto=format&fit=crop&q=80&w=1200',
  ];
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center text-xs sm:text-sm text-gray-500 mb-4 sm:mb-8 overflow-x-auto whitespace-nowrap hide-scrollbar pb-2">
          <Link to="/" className="hover:text-gray-900 transition-colors shrink-0">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 mx-1 sm:mx-2 shrink-0" />
          <Link to="/products" className="hover:text-gray-900 transition-colors shrink-0">Products</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 mx-1 sm:mx-2 shrink-0" />
          <span className="text-gray-900 font-medium shrink-0">Grey Interlocking Paver</span>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16 lg:mb-24">
          {/* Left - Images */}
          <div className="space-y-3 sm:space-y-4">
            <div className="aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden relative group cursor-zoom-in bg-gray-200">
              <img
                src={mainImage}
                alt="Interlocking Paver"
                className="w-full h-full object-cover transition-opacity duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="hidden sm:flex absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
                Roll over to zoom texture
              </div>
            </div>

            {/* Scrollable thumbnails on mobile, grid on desktop */}
            <div className="flex overflow-x-auto gap-3 pb-2 sm:pb-0 sm:grid sm:grid-cols-4 sm:gap-4 hide-scrollbar snap-x">
              {images.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-20 sm:w-auto sm:h-auto sm:aspect-square flex-shrink-0 snap-center rounded-xl overflow-hidden cursor-pointer border-2 transition-colors ${mainImage === img ? 'border-[#00E65B]' : 'border-transparent hover:border-gray-300'}`}
                >
                  <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Right - Details */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-[#00E65B] text-[10px] sm:text-xs font-semibold tracking-wide uppercase mb-3 sm:mb-6">
              PREMIUM SERIES
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-6 tracking-tight leading-tight">
              Grey Interlocking Paver - Classic
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-8 sm:mb-10">
              Our signature interlocking paver combines exceptional durability with a timeless aesthetic. Engineered for heavy-duty traffic areas while maintaining a sophisticated architectural finish. Perfect for commercial plazas and high-end residential projects.
            </p>

            {/* Key Specs Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Ruler className="w-4 h-4 sm:w-5 sm:h-5 text-[#00E65B]" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5 sm:mb-1">Dimensions</div>
                  <div className="font-bold text-sm sm:text-base text-gray-900">200 × 100 × 80 mm</div>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-[#00E65B]" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5 sm:mb-1">Color</div>
                  <div className="font-bold text-sm sm:text-base text-gray-900">Slate Gray / Ash</div>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Dumbbell className="w-4 h-4 sm:w-5 sm:h-5 text-[#00E65B]" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5 sm:mb-1">Strength</div>
                  <div className="font-bold text-sm sm:text-base text-gray-900">M40 Grade Concrete</div>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Layers className="w-4 h-4 sm:w-5 sm:h-5 text-[#00E65B]" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5 sm:mb-1">Finish</div>
                  <div className="font-bold text-sm sm:text-base text-gray-900">Anti-skid Matte</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Request a Custom Quote</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Quantity (Sq. Ft.)</label>
                  <input type="number" defaultValue="500" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#00E65B] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Project Timeline</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#00E65B] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white appearance-none">
                    <option>Within 1 Month</option>
                    <option>1-3 Months</option>
                    <option>3+ Months</option>
                  </select>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsQuoteRequested(true);
                  setTimeout(() => setIsQuoteRequested(false), 3000);
                }}
                disabled={isQuoteRequested}
                className={`w-full font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 ${isQuoteRequested ? 'bg-green-100 text-[#00E65B]' : 'bg-[#00E65B] hover:bg-[#00CC52] text-white'}`}
              >
                {isQuoteRequested ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Quote Requested!
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Get Pricing & Availability
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Recommended Applications */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Recommended Applications</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Residential Driveways', desc: 'Durable, aesthetic, and low maintenance', img: 'https://images.unsplash.com/photo-1693762445454-0d6f5ba2c592?auto=format&fit=crop&q=80&w=600' },
              { title: 'Commercial Plazas', desc: 'High-traffic resistance and structural integrity', img: 'https://images.unsplash.com/photo-1604762537282-b64715e17b6d?auto=format&fit=crop&q=80&w=600' },
              { title: 'Public Walkways', desc: 'Universal accessibility and weather resistance', img: 'https://images.unsplash.com/photo-1743802969597-cded1a7356bd?auto=format&fit=crop&q=80&w=600' },
            ].map((app, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden aspect-[4/3] group">
                <img src={app.img} alt={app.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold text-lg mb-1">{app.title}</h3>
                  <p className="text-gray-300 text-sm">{app.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Similar Products */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Similar Products</h2>
            <Link to="/products" className="text-[#00E65B] font-medium hover:text-[#00CC52] transition-colors flex items-center">
              View All Products <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: 'Classic Red Paver', series: 'Heritage Series', img: 'https://images.unsplash.com/photo-1762532729809-898bd0a7a5f4?auto=format&fit=crop&q=80&w=400' },
              { title: 'Sandstone Yellow', series: 'Natural Earth Series', img: 'https://images.unsplash.com/photo-1604762537234-5cd2ed244d49?auto=format&fit=crop&q=80&w=400' },
              { title: 'Charcoal Grip', series: 'Performance Series', img: 'https://images.unsplash.com/photo-1762033462515-82ef68f5841d?auto=format&fit=crop&q=80&w=400' },
              { title: 'Granite Fleck', series: 'Premium Series', img: 'https://images.unsplash.com/photo-1693762445454-0d6f5ba2c592?auto=format&fit=crop&q=80&w=400' },
            ].map((product, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="rounded-2xl overflow-hidden aspect-square mb-4">
                  <img src={product.img} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{product.title}</h3>
                <p className="text-sm text-gray-500">{product.series}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
