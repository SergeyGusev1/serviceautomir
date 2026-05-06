import { useState } from 'react';
import { useData } from '../context/DataContext';
import Lightbox from '../components/Lightbox';

export default function Gallery() {
  const { gallery } = useData();
  const [activeCategory, setActiveCategory] = useState('Все');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const categories = ['Все', ...new Set(gallery.map(p => p.category).filter(Boolean))];
  const filtered = activeCategory === 'Все' ? gallery : gallery.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative pt-24 pb-14 bg-zinc-900 border-b border-zinc-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Портфолио</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-4">Наши работы</h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Фотографии нашего автосервиса и выполненных работ
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/25'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((photo, idx) => {
              const realIdx = gallery.indexOf(photo);
              return (
                <button
                  key={photo.id}
                  onClick={() => setLightboxIdx(realIdx)}
                  className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 transition-all"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end p-4">
                    <div className="text-left">
                      <div className="text-white font-medium text-sm">{photo.alt}</div>
                      {photo.category && (
                        <div className="text-amber-400 text-xs mt-1">{photo.category}</div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-24 text-zinc-600">Фотографий пока нет</div>
        )}
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          photos={gallery}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onPrev={() => setLightboxIdx(i => Math.max(0, i - 1))}
          onNext={() => setLightboxIdx(i => Math.min(gallery.length - 1, i + 1))}
        />
      )}
    </div>
  );
}
