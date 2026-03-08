import { Link } from 'react-router-dom';
import { Award, Shield, Leaf, Target, CloudRain, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
            <img
              src="/images/about/craftsmanship.jpg"
              alt="Stone factory craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-xl">
            <div className="text-[#00E65B] text-sm font-bold tracking-widest uppercase mb-4">Our Legacy</div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Crafting Excellence in Every Stone
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              At Pavni Stones, we combine traditional craftsmanship with modern technology to deliver premium paving solutions worldwide. Our commitment to quality is etched in every slab we produce.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Founded with a vision to redefine outdoor spaces, Pavni Stones has grown from a local manufacturer to a global leader in premium stone production. Our journey began over three decades ago in the heart of India's richest stone quarries.
                </p>
                <p>
                  What started as a small family operation has transformed into a state-of-the-art industrial complex, yet our core values remain unchanged. We believe that natural stone is more than just a building material; it's a piece of the earth's history that deserves to be handled with integrity and respect.
                </p>
                <p>
                  Today, our stones pave the plazas of major European cities, the driveways of luxury estates in the Americas, and the landscapes of sustainable developments in Asia.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-square">
                <img
                  src="/images/about/industrial-cutting.jpg"
                  alt="Industrial stone cutting"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4] mt-12">
                <img
                  src="/images/about/stone-yard.jpg"
                  alt="Stone yard selection"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600">
              We pride ourselves on maintaining the highest standards across every piece we produce, ensuring consistency, reliability, and unparalleled beauty.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Premium Quality', desc: 'Using only the finest raw materials sourced from sustainable quarries across the globe.' },
              { icon: Shield, title: 'Extreme Durability', desc: 'Our stones are engineered to withstand the test of time and heavy industrial usage.' },
              { icon: Leaf, title: 'Eco-Friendly', desc: 'Committed to low-impact extraction and water-recycling production methods.' },
              { icon: Target, title: 'Precision Cut', desc: 'State-of-the-art Italian CNC machinery ensures millimeter-perfect finishing.' },
              { icon: CloudRain, title: 'Weather Resistant', desc: 'Tested against extreme freeze-thaw cycles and intense UV exposure.' },
              { icon: Users, title: 'Expert Craftsmanship', desc: 'A team of over 200 artisans with multi-generational stone-working expertise.' },
            ].map((feature, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-[#00E65B]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Manufacturing Process</h2>
            <p className="text-gray-600">From raw earth to architectural masterpiece</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Extraction', desc: 'Careful selection and block extraction from our exclusive quarries.', img: '/images/about/industrial-cutting.jpg' },
              { step: '02', title: 'Processing', desc: 'Advanced multi-wire cutting into precise slabs and dimensions.', img: '/images/about/processing.jpg' },
              { step: '03', title: 'Finishing', desc: 'Honing, polishing, or flaming to achieve the desired texture.', img: '/images/about/finishing.jpg' },
              { step: '04', title: 'QC & Shipping', desc: 'Rigorous inspection and secure packaging for global transit.', img: '/images/about/shipping.jpg' },
            ].map((process, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 rounded-full bg-[#00E65B] text-white flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  {process.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-sm text-gray-500 mb-6">{process.desc}</p>
                <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-sm">
                  <img src={process.img} alt={process.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-[#111827] rounded-3xl p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to elevate your project?</h2>
            <p className="text-gray-400 text-lg">Partner with the world's most trusted stone manufacturer.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/products" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-[#00E65B] hover:bg-[#00CC52] transition-colors">
              Request Catalogue
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 border border-gray-600 text-base font-bold rounded-xl text-white hover:bg-gray-800 transition-colors">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
