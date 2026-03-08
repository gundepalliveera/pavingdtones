import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Applications() {
  const applications = [
    {
      id: 1,
      name: "Driveways",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      description: "Modern interlocking paving stones used for residential and luxury driveway entrances."
    },
    {
      id: 2,
      name: "Walkways",
      image: "https://images.unsplash.com/photo-1597047084897-51e81819a499?auto=format&fit=crop&q=80&w=1200",
      description: "Decorative paving stones used for pedestrian pathways and garden walkways."
    },
    {
      id: 3,
      name: "Parking Areas",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=1200",
      description: "Heavy duty concrete pavers designed for commercial and residential parking spaces."
    },
    {
      id: 4,
      name: "Garden & Landscape",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1200",
      description: "Beautiful paving stones used for landscaping, garden paths, and patios."
    },
    {
      id: 5,
      name: "Public Plaza",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200",
      description: "Large format paving slabs designed for public squares and commercial plazas."
    },
    {
      id: 6,
      name: "Streets & Roads",
      image: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&q=80&w=1200",
      description: "Durable cobblestone and paving blocks used for streets and historic roadways."
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-[#111827] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
            alt="Hero background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight">
            Paving <span className="text-[#00E65B]">Applications</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            From heavy-traffic urban plazas to elegant private driveways, our premium stone solutions are engineered for durability and designed for timeless beauty.
          </p>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {applications.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 group flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={app.image}
                  alt={app.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <h3 className="text-2xl font-bold text-white">{app.name}</h3>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <p className="text-gray-600 leading-relaxed mb-8 flex-1">
                  {app.description}
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center text-[#00E65B] font-bold group/link hover:text-[#00CC52] transition-colors"
                >
                  Explore Materials
                  <ArrowRight className="ml-2 w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features/Benefits */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Paving Solutions?</h2>
            <div className="w-20 h-1.5 bg-[#00E65B] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12 max-w-5xl mx-auto">
            {[
              { title: 'Extreme Durability', desc: 'Engineered to withstand heavy vehicle loads and extreme weather conditions without cracking.' },
              { title: 'Low Maintenance', desc: 'Our stones are treated to resist stains, fading, and weed growth for long-lasting beauty.' },
              { title: 'Natural Aesthetics', desc: 'Available in a wide range of organic textures and color palettes to complement any design.' },
              { title: 'Slip Resistance', desc: 'Safety-first textures that provide excellent grip even in wet conditions.' },
              { title: 'Environment Friendly', desc: 'Permeable solutions available to help with natural water drainage and ground cooling.' },
              { title: 'Expert Consultation', desc: 'Our technical team helps you select the right thickness and layout for your specific needs.' }
            ].map((feature, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-[#00E65B]" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#111827] rounded-[2rem] p-12 md:p-20 relative overflow-hidden text-center group">
            <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
              <img src="https://images.unsplash.com/photo-1597047084897-51e81819a499?auto=format&fit=crop&q=80&w=2000" alt="Background" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">
                Ready to transform your space?
              </h2>
              <p className="text-xl text-gray-400 mb-12">
                Download our comprehensive technical guide or request a free consultation with our paving experts today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="px-10 py-5 bg-[#00E65B] text-white font-bold rounded-2xl hover:bg-[#00CC52] transition-all hover:shadow-lg hover:shadow-[#00E65B]/20">
                  Contact Our Experts
                </Link>
                <Link to="/products" className="px-10 py-5 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-all border border-white/20">
                  View Full Catalog
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
