import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Wrench, Images, Phone, TrendingUp, Star, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const { services, gallery, contacts, company } = useData();

  const stats = [
    { label: 'Услуг', value: services.length, icon: Wrench, link: '/admin/services', color: 'amber' },
    { label: 'Фотографий', value: gallery.length, icon: Images, link: '/admin/gallery', color: 'blue' },
    { label: 'Популярных услуг', value: services.filter(s => s.featured).length, icon: Star, link: '/admin/services', color: 'green' },
  ];

  const cards = [
    { icon: Wrench, title: 'Управление услугами', desc: 'Добавляйте, редактируйте и удаляйте услуги, меняйте цены', link: '/admin/services', color: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/20' },
    { icon: Images, title: 'Галерея фотографий', desc: 'Загружайте и управляйте фотографиями автосервиса', link: '/admin/gallery', color: 'from-blue-500/20 to-cyan-500/10', border: 'border-blue-500/20' },
    { icon: Phone, title: 'Контакты и информация', desc: 'Редактируйте контактные данные и описание компании', link: '/admin/contacts', color: 'from-green-500/20 to-emerald-500/10', border: 'border-green-500/20' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Добро пожаловать!</h1>
        <p className="text-zinc-400 mt-1">Управляйте контентом сайта автосервиса «{company.name}»</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <Link
            key={i}
            to={s.link}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-amber-500/30 transition-all hover:-translate-y-0.5 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                <s.icon className="w-5 h-5 text-amber-400" />
              </div>
              <TrendingUp className="w-4 h-4 text-zinc-700" />
            </div>
            <div className="text-4xl font-black text-white mb-1">{s.value}</div>
            <div className="text-zinc-400 text-sm">{s.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Быстрые действия</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((card, i) => (
            <Link
              key={i}
              to={card.link}
              className={`bg-zinc-900 border ${card.border} rounded-2xl p-6 hover:scale-[1.01] transition-all group`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-white mb-2">{card.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{card.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          Текущая информация
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-zinc-500">Телефон: </span>
            <span className="text-zinc-200">{contacts.phone}</span>
          </div>
          <div>
            <span className="text-zinc-500">Адрес: </span>
            <span className="text-zinc-200">{contacts.address}</span>
          </div>
          <div>
            <span className="text-zinc-500">Пн–Пт: </span>
            <span className="text-zinc-200">{contacts.weekdays}</span>
          </div>
          <div>
            <span className="text-zinc-500">Суббота: </span>
            <span className="text-zinc-200">{contacts.saturday}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
