import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, ArrowRight, ChevronDown, X, CheckCircle2, Search } from 'lucide-react';

// Fallback Unsplash images per category
const CATEGORY_FALLBACK: Record<string, string> = {
  'Interlocking Paver': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=75&auto=format&fit=crop',
  'Industrial Paver': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=75&auto=format&fit=crop',
  'Cobblestone': 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&q=75&auto=format&fit=crop',
  'Limestone': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=75&auto=format&fit=crop',
  'Granite Paver': 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=75&auto=format&fit=crop',
  'Wall Cladding': 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=75&auto=format&fit=crop',
  'Decorative Paver': 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=75&auto=format&fit=crop',
  'Plaza Paver': 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=75&auto=format&fit=crop',
  'Landscape Stone': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=75&auto=format&fit=crop',
  'Concrete Paver': 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=600&q=75&auto=format&fit=crop',
  'Street Paver': 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=600&q=75&auto=format&fit=crop',
  'Patio Stone': 'https://images.unsplash.com/photo-1574739782594-db4ead022697?w=600&q=75&auto=format&fit=crop',
};

const allProducts = [
  {
    id: 1,
    name: "Interlocking Paver – Slate Grey",
    category: "Interlocking Paver",
    color: "Slate Grey",
    size: "200x100 mm",
    thickness: "80 mm",
    applications: ["Driveway", "Parking", "Walkway"],
    image: "/images/products/interlocking-slate-grey.jpg"
  },
  {
    id: 2,
    name: "Heavy Duty Paver – Dark Basalt",
    category: "Industrial Paver",
    color: "Dark Basalt",
    size: "200x200 mm",
    thickness: "100 mm",
    applications: ["Industrial Yard", "Truck Parking"],
    image: "/images/products/heavy-basalt-paver.jpg"
  },
  {
    id: 3,
    name: "Architectural Cobblestone – Mixed",
    category: "Cobblestone",
    color: "Mixed",
    size: "100x100 mm",
    thickness: "60 mm",
    applications: ["Historic Streets", "Plaza", "Courtyard"],
    image: "/images/products/cobblestone-mixed.jpg"
  },
  {
    id: 4,
    name: "Premium Limestone Slab – Beige",
    category: "Limestone",
    color: "Beige",
    size: "600x600 mm",
    thickness: "30 mm",
    applications: ["Patio", "Luxury Patio", "Outdoor Flooring"],
    image: "/images/products/limestone-beige.jpg"
  },
  {
    id: 5,
    name: "Granite Fleck Paver",
    category: "Granite Paver",
    color: "Granite Fleck",
    size: "200x100 mm",
    thickness: "80 mm",
    applications: ["Driveway", "Plaza"],
    image: "/images/products/granite-fleck.jpg"
  },
  {
    id: 6,
    name: "Sandstone Patio Stone",
    category: "Sandstone",
    color: "Sand",
    size: "400x400 mm",
    thickness: "40 mm",
    applications: ["Patio", "Garden", "Landscape"],
    image: "/images/products/sandstone-patio.jpg"
  },
  {
    id: 7,
    name: "Charcoal Grip Paver",
    category: "Concrete Paver",
    color: "Charcoal",
    size: "200x100 mm",
    thickness: "80 mm",
    applications: ["Parking", "Street", "Commercial Areas"],
    image: "/images/products/charcoal-grip.jpg"
  },
  {
    id: 8,
    name: "Urban Plaza Slab",
    category: "Plaza Paver",
    color: "Light Grey",
    size: "600x600 mm",
    thickness: "80 mm",
    applications: ["Public Plaza", "Commercial Walkway"],
    image: "/images/products/urban-plaza-slab.jpg"
  },
  {
    id: 9,
    name: "Heritage Street Cobble",
    category: "Cobblestone",
    color: "Rustic Brown",
    size: "120x120 mm",
    thickness: "80 mm",
    applications: ["Historic Streets", "Resorts"],
    image: "/images/products/heritage-cobble.jpg"
  },
  {
    id: 10,
    name: "Luxury Courtyard Stone",
    category: "Courtyard Stone",
    color: "Cream",
    size: "500x500 mm",
    thickness: "40 mm",
    applications: ["Courtyard", "Villa Garden"],
    image: "/images/products/luxury-courtyard-stone.jpg"
  }
];

const SIZE_OPTIONS = ['30 mm', '40 mm', '60 mm', '80 mm', '100 mm'];
const ITEMS_PER_PAGE = 12;

// Collect all unique applications from product data
const ALL_APPLICATIONS = Array.from(
  new Set(allProducts.flatMap(p => p.applications))
).sort();

export default function Products() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(() => {
    return searchParams.get('search') || '';
  });
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    const cat = searchParams.get('category');
    return cat ? [cat] : [];
  });
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedUse, setSelectedUse] = useState('All Applications');
  const [sortBy, setSortBy] = useState('Default');
  const [page, setPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);

  // Re-sync when the URL query params change (back/forward nav or search from header)
  useEffect(() => {
    const cat = searchParams.get('category');
    setSelectedCategories(cat ? [cat] : []);

    const q = searchParams.get('search');
    setSearch(q || '');

    setPage(1);
  }, [searchParams]);

  const availableCategories = Array.from(new Set(allProducts.map(p => p.category))).sort();
  const availableColors = Array.from(new Set(allProducts.map(p => p.color))).sort();

  const toggle = <T extends string>(
    state: T[], setState: React.Dispatch<React.SetStateAction<T[]>>, value: T
  ) => { setState(state.includes(value) ? state.filter(i => i !== value) : [...state, value]); setPage(1); };

  const removeFilter = (type: string, value: string) => {
    if (type === 'category') setSelectedCategories(p => p.filter(v => v !== value));
    if (type === 'color') setSelectedColors(p => p.filter(v => v !== value));
    if (type === 'size') setSelectedSizes(p => p.filter(v => v !== value));
    if (type === 'use') { setSelectedUse('All Applications'); }
    setPage(1);
  };

  const clearAll = () => {
    setSelectedCategories([]); setSelectedColors([]); setSelectedSizes([]);
    setSelectedUse('All Applications'); setSearch(''); setPage(1);
  };

  const filteredProducts = useMemo(() => {
    let list = allProducts.filter(p => {
      const catOk = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const colOk = selectedColors.length === 0 || selectedColors.includes(p.color);
      const sizeOk = selectedSizes.length === 0 || selectedSizes.includes(p.thickness);
      const useOk = selectedUse === 'All Applications' || p.applications.includes(selectedUse);
      const srchOk = search === '' || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
      return catOk && colOk && sizeOk && useOk && srchOk;
    });
    if (sortBy === 'Name: A–Z') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'Category') list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    return list;
  }, [selectedCategories, selectedColors, selectedSizes, selectedUse, search, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const pageProducts = filteredProducts.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const activeFilters = [
    ...selectedCategories.map(v => ({ type: 'category', value: v })),
    ...selectedColors.map(v => ({ type: 'color', value: v })),
    ...selectedSizes.map(v => ({ type: 'size', value: v })),
    ...(selectedUse !== 'All Applications' ? [{ type: 'use', value: selectedUse }] : []),
  ];
  const hasFilters = activeFilters.length > 0 || search !== '';

  const COLOR_DOT: Record<string, string> = {
    'Slate Grey': '#64748b', 'Dark Basalt': '#1f2937', 'Mixed': 'linear-gradient(135deg,#64748b 50%,#d9b483 50%)',
    'Beige': '#e8d5b7', 'Granite Fleck': 'radial-gradient(circle, #9ca3af 20%, #4b5563 80%)', 'Sand': '#d9b483',
    'Charcoal': '#374151', 'Light Grey': '#d1d5db', 'Rustic Brown': '#78350f', 'Cream': '#fef3c7',
  };

  const getBadge = (cat: string) => {
    const map: Record<string, { label: string, cls: string }> = {
      'Industrial Paver': { label: 'INDUSTRIAL', cls: 'bg-blue-600' },
      'Granite Paver': { label: 'PREMIUM', cls: 'bg-amber-500' },
      'Cobblestone': { label: 'HERITAGE', cls: 'bg-stone-600' },
      'Decorative Paver': { label: 'DECORATIVE', cls: 'bg-purple-600' },
      'Plaza Paver': { label: 'PLAZA', cls: 'bg-teal-600' },
    };
    return map[cat] || null;
  };

  // Shared filter panel content — used in both desktop sidebar and mobile drawer
  const FilterPanelContent = (
    <div className="space-y-5">
      {/* COLOR — compact swatch dots */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          <span className="w-3 h-3 rounded-full bg-gradient-to-br from-red-400 via-yellow-300 to-blue-400 inline-block" />
          COLOR
        </div>
        <div className="flex flex-wrap gap-2">
          {availableColors.map(color => {
            const sel = selectedColors.includes(color);
            return (
              <button key={color} title={color} onClick={() => toggle(selectedColors, setSelectedColors, color)}
                className={`w-7 h-7 rounded-full border-2 transition-all ${sel ? 'border-[#00E65B] scale-110 shadow-md' : 'border-transparent hover:border-gray-400'}`}
                style={{ background: COLOR_DOT[color] || '#ccc' }} />
            );
          })}
        </div>
        {selectedColors.length > 0 && (
          <p className="text-xs text-gray-500 mt-2">{selectedColors.join(', ')}</p>
        )}
      </div>

      <hr className="border-gray-100" />

      {/* SIZE — 4 per row */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><path d="M1 8h14M8 1v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          SIZE
        </div>
        <div className="grid grid-cols-4 gap-2">
          {SIZE_OPTIONS.map(s => {
            const sel = selectedSizes.includes(s);
            return (
              <button key={s} onClick={() => toggle(selectedSizes, setSelectedSizes, s)}
                className={`py-1.5 rounded-lg text-xs font-semibold border transition-all text-center ${sel ? 'bg-[#00E65B] text-white border-[#00E65B]' : 'bg-white text-gray-700 border-gray-200 hover:border-[#00E65B] hover:text-[#00E65B]'}`}>
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* USE */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" /><rect x="9" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" /><rect x="1" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" /><rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" /></svg>
          USE
        </div>
        <div className="relative">
          <select value={selectedUse} onChange={e => { setSelectedUse(e.target.value); setPage(1); }}
            className="w-full appearance-none bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#00E65B] pr-8 cursor-pointer">
            <option>All Applications</option>
            {ALL_APPLICATIONS.map(app => <option key={app} value={app}>{app}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>
      </div>

      {hasFilters && (
        <button onClick={clearAll} className="w-full py-2 text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors border border-dashed border-gray-200 rounded-lg hover:border-red-300">
          ✕ Clear Filters
        </button>
      )}
    </div>
  );

  // Desktop-only extra content (CATEGORY section)
  const DesktopOnlyFilters = (
    <div className="mt-5 pt-5 border-t border-gray-100 space-y-5">
      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
        <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        CATEGORY
      </div>
      <div className="space-y-2">
        {availableCategories.map(cat => {
          const sel = selectedCategories.includes(cat);
          const count = allProducts.filter(p => p.category === cat).length;
          return (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group" onClick={() => toggle(selectedCategories, setSelectedCategories, cat)}>
              <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors flex-shrink-0 ${sel ? 'bg-[#00E65B] border-[#00E65B]' : 'border-gray-300 group-hover:border-[#00E65B]'}`}>
                {sel && <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </div>
              <span className={`text-sm flex-1 leading-tight ${sel ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>{cat}</span>
              <span className="text-[10px] text-gray-400 bg-gray-100 rounded-full px-1.5 py-0.5 font-medium">{count}</span>
            </label>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <div className="flex items-center text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-gray-900 font-medium">Our Product Catalog</span>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-6">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-2 tracking-tight">Our Product Catalog</h1>
          <p className="text-base md:text-lg text-gray-500">Premium paving stones for every architectural need.</p>
        </div>

        {/* Mobile search + filter button bar */}
        <div className="flex items-center gap-3 mb-5 lg:hidden">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search products..."
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00E65B] bg-white" />
          </div>
          <button onClick={() => setFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:border-[#00E65B] transition-colors flex-shrink-0 shadow-sm">
            <SlidersHorizontal className="w-4 h-4 text-[#00E65B]" />
            Filters
            {activeFilters.length > 0 && (
              <span className="bg-[#00E65B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{activeFilters.length}</span>
            )}
          </button>
        </div>

        {/* Mobile Filter Drawer Overlay */}
        {filterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" aria-modal="true">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setFilterOpen(false)} />
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-[#00E65B]" />
                  <h2 className="text-base font-bold text-gray-900">Product Selector</h2>
                </div>
                <button onClick={() => setFilterOpen(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="px-6 py-5">
                {FilterPanelContent}
              </div>
              <div className="sticky bottom-0 px-6 py-4 border-t border-gray-100 bg-white">
                <button onClick={() => setFilterOpen(false)}
                  className="w-full py-3 bg-[#00E65B] text-white font-bold rounded-xl hover:bg-[#00CC52] transition-colors">
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">

          {/* ─── Sidebar (desktop only) ─── */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-28 overflow-hidden">
              <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
                <SlidersHorizontal className="w-5 h-5 text-[#00E65B]" />
                <h2 className="text-base font-bold text-gray-900">Product Selector</h2>
              </div>

              <div className="px-6 py-5">
                {FilterPanelContent}
                {DesktopOnlyFilters}
              </div>
            </div>
          </aside>

          {/* ─── Main Content ─── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-gray-500">
                  Showing <strong>{filteredProducts.length}</strong> of <strong>{allProducts.length}</strong> Results
                </span>
                {activeFilters.map(f => (
                  <span key={`${f.type}-${f.value}`} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 text-[#00E65B] text-xs font-semibold border border-green-100">
                    {f.value} <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => removeFilter(f.type, f.value)} />
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm text-gray-500">Sort by:</span>
                <div className="relative">
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                    className="appearance-none bg-transparent font-semibold text-sm text-gray-900 pr-6 focus:outline-none cursor-pointer">
                    <option>Default</option>
                    <option>Name: A–Z</option>
                    <option>Category</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-900" />
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {pageProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5 mb-10">
                {pageProducts.map(product => {
                  const badge = getBadge(product.category);
                  const fallback = CATEGORY_FALLBACK[product.category] || CATEGORY_FALLBACK['Concrete Paver'];
                  return (
                    <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group flex flex-col">
                      {/* Image */}
                      <Link to={`/products/${product.id}`} className="relative block overflow-hidden h-48 bg-gray-100 flex-shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={e => { (e.target as HTMLImageElement).src = fallback; }}
                        />
                        {badge && (
                          <span className={`absolute top-4 left-4 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wide capitalize bg-[#00E65B]`}>
                            {badge.label}
                          </span>
                        )}
                      </Link>

                      {/* Card Body */}
                      <div className="p-5 flex flex-col flex-1">
                        {/* Category label */}
                        <span className="text-xs font-bold text-[#00E65B] uppercase tracking-wider mb-2 block truncate">
                          {product.category}
                        </span>

                        {/* Name */}
                        <Link to={`/products/${product.id}`}>
                          <h3 className="text-base sm:text-lg font-bold text-[#0f172a] mb-4 hover:text-[#00E65B] transition-colors leading-snug line-clamp-2">
                            {product.name}
                          </h3>
                        </Link>

                        {/* Specs Table */}
                        <div className="grid grid-cols-[auto_1fr] gap-x-2 sm:gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#475569] mb-4">
                          <div className="font-semibold">Size:</div>
                          <div className="line-clamp-1">{product.size}mm × {product.thickness}</div>
                          <div className="font-semibold">Color:</div>
                          <div className="line-clamp-1">{product.color}</div>
                        </div>

                        {/* Price Placeholder (User mockup has ₹ 45 / sq.ft) */}
                        <div className="text-base font-bold text-[#00E65B] mb-5">
                          ₹ {40 + (product.id % 15) * 5} / sq.ft
                        </div>

                        {/* Bottom Buttons */}
                        <div className="flex items-center gap-3 mt-auto">
                          <Link to={`/products/${product.id}`}
                            className="flex-1 bg-[#111827] text-white text-sm font-bold py-3 rounded-xl hover:bg-black transition-colors flex items-center justify-center">
                            View Details
                          </Link>
                          <a href={`https://wa.me/919391355707?text=${encodeURIComponent(`Hi, I'm interested in the ${product.name}.`)}`} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#ecfdf5] rounded-xl flex items-center justify-center flex-shrink-0 hover:bg-[#d1fae5] transition-colors">
                            <svg className="w-6 h-6 text-[#00E65B]" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17.472 14.38c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-20 text-center bg-white rounded-2xl border border-gray-100">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters to see more results.</p>
                <button onClick={clearAll} className="px-6 py-2.5 bg-[#00E65B] text-white font-bold rounded-xl hover:bg-[#00CC52] transition-colors">
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-4">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition-colors">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button key={n} onClick={() => setPage(n)}
                    className={`w-10 h-10 rounded-xl font-bold flex items-center justify-center transition-colors ${n === page ? 'bg-[#00E65B] text-white' : 'hover:bg-gray-100 text-gray-700'}`}>
                    {n}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
