import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');

  const projects = [
    { id: 1, title: 'Interlocking Pavers', location: 'Premium Pavers', category: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1743802969597-cded1a7356bd?auto=format&fit=crop&q=80&w=800', className: 'aspect-[3/4]' },
    { id: 2, title: 'Cobblestone', location: 'Heritage Pavers', category: 'PUBLIC SPACES', img: 'https://images.unsplash.com/photo-1762532729809-898bd0a7a5f4?auto=format&fit=crop&q=80&w=800', className: 'aspect-square' },
    { id: 3, title: 'Limestone Slabs', location: 'Outdoor Flooring', category: 'RESIDENTIAL', img: 'https://images.unsplash.com/photo-1604762537234-5cd2ed244d49?auto=format&fit=crop&q=80&w=800', className: 'aspect-[3/4]' },
    { id: 4, title: 'Granite Pavers', location: 'Durable Surfaces', category: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1762033462515-82ef68f5841d?auto=format&fit=crop&q=80&w=800', className: 'aspect-square' },
    { id: 5, title: 'Sandstone Pavers', location: 'Natural Textures', category: 'RESIDENTIAL', img: 'https://images.unsplash.com/photo-1693762445454-0d6f5ba2c592?auto=format&fit=crop&q=80&w=800', className: 'aspect-square' },
    { id: 6, title: 'Wall Cladding Stone', location: 'Exterior Wall', category: 'PUBLIC SPACES', img: 'https://images.unsplash.com/photo-1604762537282-b64715e17b6d?auto=format&fit=crop&q=80&w=800', className: 'aspect-square' },
  ];

  const filteredProjects = activeTab === 'All'
    ? projects
    : projects.filter(p => p.category.toLowerCase() === activeTab.toLowerCase());

  // Distribute projects into 3 columns for masonry effect
  const columns: any[][] = [[], [], []];
  filteredProjects.forEach((p, i) => {
    columns[i % 3].push(p);
  });

  return (
    <div className="bg-gray-50 min-h-screen py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="text-[#00E65B] text-sm font-bold tracking-widest uppercase mb-4">PORTFOLIO</div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
              Featured Architectural Projects
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              From urban landscapes to private estates, discover how our premium natural stones transform spaces into enduring architectural landmarks.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
            {['All', 'Commercial', 'Residential', 'Public Spaces'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === tab
                  ? 'bg-gray-900 text-white shadow-lg scale-105'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-6">
              {col.map((project) => (
                <div
                  key={project.id}
                  className={`relative rounded-3xl overflow-hidden group cursor-pointer ${project.className} shadow-sm hover:shadow-xl transition-all duration-500`}
                >
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="text-[#00E65B] text-xs font-bold tracking-wider uppercase mb-2">{project.category}</div>
                    <h3 className="text-white font-bold text-2xl mb-2">{project.title}</h3>
                    <div className="flex items-center text-gray-300 text-sm"><MapPin className="w-4 h-4 mr-1" />{project.location}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-[#111827] rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00E65B]/10 to-transparent"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Elevate your next project with premium natural stone.
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Our experts are ready to provide technical consultation and custom samples for your specific design requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-[#00E65B] hover:bg-[#00CC52] transition-colors">
                Contact Our Experts
              </Link>
              <Link to="/products" className="inline-flex items-center justify-center px-8 py-4 border border-gray-600 text-base font-bold rounded-xl text-white hover:bg-gray-800 transition-colors">
                Download Catalog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
