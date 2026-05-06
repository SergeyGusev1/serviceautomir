import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Phone, Wrench, Monitor, Droplets, Settings2, CircleDot, GitMerge, Disc3, Zap, Plug, Repeat2, Paintbrush, Shield, Thermometer } from 'lucide-react';

const ICON_MAP = {
  monitor: Monitor, droplets: Droplets, 'settings-2': Settings2,
  'circle-dot': CircleDot, 'git-merge': GitMerge, 'disc-3': Disc3,
  zap: Zap, plug: Plug, 'repeat-2': Repeat2, paintbrush: Paintbrush,
  shield: Shield, thermometer: Thermometer,
};

export default function Services() {
  const { services, contacts } = useData();
  const [activeCategory, setActiveCategory] = useState('Все');

  const categories = ['Все', ...new Set(services.map(s => s.category).filter(Boolean))];
  const filtered = activeCategory === 'Все' ? services : services.filter(s => s.category === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative pt-24 pb-14 bg-zinc-900 border-b border-zinc-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Весь спектр услуг</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-4">Наши услуги</h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Профессиональный ремонт и обслуживание автомобилей всех марок
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Category filter */}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(service => {
            const Icon = ICON_MAP[service.icon] || Wrench;
            return (
              <div
                key={service.id}
                className="group bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/5"
              >
                {service.featured && (
                  <span className="inline-block text-xs font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg mb-4">
                    Популярная
                  </span>
                )}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-zinc-600 font-medium mb-1">{service.category}</div>
                    <h3 className="font-bold text-white text-lg leading-tight mb-2">{service.name}</h3>
                  </div>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed mt-3 mb-4">{service.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                  <span className="text-amber-400 font-bold text-xl">{service.price}</span>
                  <a
                    href={`tel:${contacts.phone.replace(/\D/g,'')}`}
                    className="flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-amber-400 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Записаться
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-zinc-600">Услуги не найдены</div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent" />
          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-3">Не нашли нужную услугу?</h3>
            <p className="text-zinc-400 mb-6">Позвоните нам — мы обсудим вашу задачу и предложим решение</p>
            <a
              href={`tel:${contacts.phone.replace(/\D/g,'')}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-bold rounded-2xl hover:from-amber-400 hover:to-orange-400 shadow-xl shadow-amber-500/20 transition-all hover:-translate-y-0.5 text-lg"
            >
              <Phone className="w-5 h-5" />
              {contacts.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
