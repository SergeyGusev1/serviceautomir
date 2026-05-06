import { Link } from 'react-router-dom';
import { Car, Phone, MapPin, Clock, Mail, ExternalLink } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function Footer() {
  const { contacts, company } = useData();

  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <Car className="w-5 h-5 text-zinc-950" />
              </div>
              <span className="font-black text-xl tracking-wider text-white">
                АВТ<span className="text-amber-400">О</span>МИР
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">{company.description}</p>
            {contacts.vk && (
              <a
                href={contacts.vk}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-sm text-zinc-400 hover:text-amber-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                ВКонтакте
              </a>
            )}
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Навигация</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Главная' },
                { to: '/services', label: 'Услуги' },
                { to: '/gallery', label: 'Галерея' },
                { to: '/contacts', label: 'Контакты' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-zinc-400 hover:text-amber-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Контакты</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-zinc-400">
                <MapPin className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                {contacts.address}
              </li>
              <li>
                <a href={`tel:${contacts.phone.replace(/\D/g,'')}`} className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-amber-400 transition-colors">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  {contacts.phone}
                </a>
              </li>
              {contacts.phone2 && (
                <li>
                  <a href={`tel:${contacts.phone2.replace(/\D/g,'')}`} className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-amber-400 transition-colors">
                    <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                    {contacts.phone2}
                  </a>
                </li>
              )}
              {contacts.email && (
                <li>
                  <a href={`mailto:${contacts.email}`} className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-amber-400 transition-colors">
                    <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                    {contacts.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Режим работы</h4>
            <ul className="space-y-2.5">
              {[contacts.weekdays, contacts.saturday, contacts.sunday].filter(Boolean).map((h, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-zinc-400">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} Автосервис «Автомир». Все права защищены.
          </p>
          <p className="text-zinc-700 text-xs">г. Тверь</p>
        </div>
      </div>
    </footer>
  );
}
