import { useData } from '../context/DataContext';
import { Phone, MapPin, Clock, Mail, ExternalLink } from 'lucide-react';

export default function Contacts() {
  const { contacts, company } = useData();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative pt-24 pb-14 bg-zinc-900 border-b border-zinc-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Мы здесь</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-4">Контакты</h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Приезжайте к нам или свяжитесь любым удобным способом
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Info cards */}
          <div className="space-y-5 lg:col-span-1">

            {/* Address */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="font-bold text-white">Адрес</h3>
              </div>
              <p className="text-zinc-300">{contacts.address}</p>
              {contacts.mapSrc && (
                <a
                  href={`https://yandex.ru/maps/org/avtomir/92823862087/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-amber-400 hover:text-amber-300 transition-colors mt-3"
                >
                  Открыть на Яндекс.Картах
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Phones */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="font-bold text-white">Телефоны</h3>
              </div>
              <a href={`tel:${contacts.phone.replace(/\D/g,'')}`} className="block text-zinc-300 hover:text-amber-400 transition-colors font-medium text-lg">
                {contacts.phone}
              </a>
              {contacts.phone2 && (
                <a href={`tel:${contacts.phone2.replace(/\D/g,'')}`} className="block text-zinc-400 hover:text-amber-400 transition-colors mt-1">
                  {contacts.phone2}
                </a>
              )}
              {contacts.email && (
                <a href={`mailto:${contacts.email}`} className="flex items-center gap-2 text-zinc-400 hover:text-amber-400 transition-colors mt-3 text-sm">
                  <Mail className="w-4 h-4" />
                  {contacts.email}
                </a>
              )}
            </div>

            {/* Hours */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="font-bold text-white">Режим работы</h3>
              </div>
              <div className="space-y-2">
                {[contacts.weekdays, contacts.saturday, contacts.sunday].filter(Boolean).map((h, i) => (
                  <div key={i} className={`text-sm ${i === 2 ? 'text-zinc-600' : 'text-zinc-300'}`}>{h}</div>
                ))}
              </div>
            </div>

            {contacts.vk && (
              <a
                href={contacts.vk}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-blue-600/10 border border-blue-600/20 rounded-2xl p-4 text-blue-400 hover:bg-blue-600/20 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-600/20 flex items-center justify-center font-bold text-lg">ВК</div>
                <div>
                  <div className="font-semibold text-sm">ВКонтакте</div>
                  <div className="text-blue-500 text-xs">Наша страница</div>
                </div>
              </a>
            )}
          </div>

          {/* Map */}
          <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden min-h-[400px]">
            {contacts.mapSrc ? (
              <iframe
                src={contacts.mapSrc}
                width="100%"
                height="100%"
                style={{ minHeight: '400px', border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Карта"
              />
            ) : (
              <div className="h-full flex items-center justify-center text-zinc-600 min-h-[400px]">
                <div className="text-center">
                  <MapPin className="w-12 h-12 mx-auto mb-3 text-zinc-700" />
                  <p>Карта не настроена</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent" />
          <div className="relative">
            <h3 className="text-2xl font-black text-white mb-2">Готовы к записи?</h3>
            <p className="text-zinc-400 mb-6">Звоните прямо сейчас — ответим на все вопросы</p>
            <a
              href={`tel:${contacts.phone.replace(/\D/g,'')}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-bold rounded-2xl hover:from-amber-400 hover:to-orange-400 shadow-lg shadow-amber-500/20 transition-all hover:-translate-y-0.5 text-lg"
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
