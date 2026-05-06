import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import {
  Phone, ArrowRight, Star, Shield, Clock, Wrench, CheckCircle2,
  Monitor, Droplets, Settings2, CircleDot, GitMerge, Disc3,
  Zap, Plug, Repeat2, Paintbrush, Thermometer, ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import Lightbox from '../components/Lightbox';

const ICON_MAP = {
  monitor: Monitor, droplets: Droplets, 'settings-2': Settings2,
  'circle-dot': CircleDot, 'git-merge': GitMerge, 'disc-3': Disc3,
  zap: Zap, plug: Plug, 'repeat-2': Repeat2, paintbrush: Paintbrush,
  shield: Shield, thermometer: Thermometer,
};

const WHY_US = [
  { icon: Shield, title: 'Гарантия качества', desc: 'Даём гарантию на все виды выполненных работ и установленные запчасти.' },
  { icon: Clock, title: 'Точные сроки', desc: 'Ценим ваше время — выполняем работы в оговорённые сроки без задержек.' },
  { icon: Wrench, title: 'Опытные мастера', desc: 'Команда сертифицированных специалистов с опытом более 10 лет.' },
  { icon: CheckCircle2, title: 'Честные цены', desc: 'Прозрачное ценообразование. Никаких скрытых платежей и доплат.' },
];

const REVIEWS = [
  { name: 'Алексей К.', car: 'Toyota Camry', text: 'Отличный сервис! Диагностировали и починили проблему с подвеской за один день. Мастера профессиональны, цены разумные.', rating: 5 },
  { name: 'Мария С.', car: 'Hyundai Solaris', text: 'Обращаюсь уже третий год подряд. Всегда качественно и в срок. Очень довольна обслуживанием!', rating: 5 },
  { name: 'Дмитрий Н.', car: 'BMW X5', text: 'Делали замену ремня ГРМ — работа выполнена качественно, использовали оригинальные запчасти. Рекомендую!', rating: 5 },
];

function ServiceCard({ service }) {
  const Icon = ICON_MAP[service.icon] || Wrench;
  return (
    <div className="group bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/5">
      <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
        <Icon className="w-6 h-6 text-amber-400" />
      </div>
      <h3 className="font-bold text-white mb-2 text-lg">{service.name}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-4 line-clamp-2">{service.description}</p>
      <div className="text-amber-400 font-bold text-lg">{service.price}</div>
    </div>
  );
}

export default function Home() {
  const { services, gallery, contacts, company } = useData();
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const featuredServices = services.filter(s => s.featured).slice(0, 6);
  const previewPhotos = gallery.slice(0, 6);

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-grid-pattern" />

        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            Тверь • Работаем с 2009 года
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
            Профессиональный<br />
            <span className="text-gradient">автосервис</span><br />
            в Твери
          </h1>

          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Ремонт и техническое обслуживание автомобилей всех марок.
            Гарантия качества, честные цены, опытные мастера.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${contacts.phone.replace(/\D/g,'')}`}
              className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-bold rounded-2xl hover:from-amber-400 hover:to-orange-400 transition-all shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 text-lg"
            >
              <Phone className="w-5 h-5" />
              Позвонить сейчас
            </a>
            <Link
              to="/services"
              className="flex items-center gap-2 px-8 py-4 border border-zinc-700 text-white font-semibold rounded-2xl hover:border-amber-500/60 hover:bg-amber-500/5 transition-all text-lg"
            >
              Все услуги
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600 animate-bounce">
          <div className="w-5 h-9 rounded-full border-2 border-zinc-700 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-amber-500 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────── */}
      <section className="bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {[
              { value: company.experience + ' лет', label: 'Опыта работы' },
              { value: company.clients, label: 'Довольных клиентов' },
              { value: company.repaired, label: 'Ремонтов выполнено' },
              { value: company.brands, label: 'Марок автомобилей' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-black text-gradient mb-1">{stat.value}</div>
                <div className="text-zinc-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Что мы делаем</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3 mb-4">Наши услуги</h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              Полный спектр услуг по обслуживанию и ремонту автомобилей
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredServices.map(s => <ServiceCard key={s.id} service={s} />)}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold rounded-2xl hover:bg-amber-500/20 transition-all"
            >
              Смотреть все услуги
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Наши преимущества</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3 mb-4">Почему выбирают нас</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((item, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center hover:border-amber-500/30 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-amber-400" />
                </div>
                <h3 className="font-bold text-white mb-2 text-lg">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ──────────────────────────────────── */}
      {previewPhotos.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Наши работы</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3 mb-4">Галерея</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {previewPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-zinc-900"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                    <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 px-3 py-1.5 rounded-lg text-sm">
                      {photo.alt}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold rounded-2xl hover:bg-amber-500/20 transition-all"
              >
                Вся галерея
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── REVIEWS ──────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Отзывы</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3">Что говорят клиенты</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-amber-500/20 transition-colors">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mb-5 italic">«{r.text}»</p>
                <div className="border-t border-zinc-800 pt-4">
                  <div className="font-semibold text-white">{r.name}</div>
                  <div className="text-zinc-500 text-sm">{r.car}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-amber-500/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-50" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Запишитесь на <span className="text-gradient">сервис</span> прямо сейчас
          </h2>
          <p className="text-zinc-400 text-lg mb-10">
            Позвоните нам или приезжайте — проведём бесплатную консультацию
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${contacts.phone.replace(/\D/g,'')}`}
              className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-bold rounded-2xl hover:from-amber-400 hover:to-orange-400 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all text-lg"
            >
              <Phone className="w-5 h-5" />
              {contacts.phone}
            </a>
            <Link
              to="/contacts"
              className="flex items-center gap-2 px-8 py-4 border border-zinc-700 text-white font-semibold rounded-2xl hover:border-amber-500/60 hover:bg-amber-500/5 transition-all text-lg"
            >
              Как добраться
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <Lightbox
          photos={previewPhotos}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onPrev={() => setLightboxIdx(i => Math.max(0, i - 1))}
          onNext={() => setLightboxIdx(i => Math.min(previewPhotos.length - 1, i + 1))}
        />
      )}
    </div>
  );
}
