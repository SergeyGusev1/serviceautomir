import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Car } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Главная', end: true },
  { to: '/services', label: 'Услуги' },
  { to: '/gallery', label: 'Галерея' },
  { to: '/contacts', label: 'Контакты' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const headerCls = scrolled || open
    ? 'bg-zinc-950/95 backdrop-blur-md shadow-lg shadow-black/30 border-b border-zinc-800/50'
    : 'bg-transparent';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerCls}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition-shadow">
              <Car className="w-5 h-5 text-zinc-950" />
            </div>
            <div className="leading-tight">
              <span className="block font-black text-xl tracking-wider text-white">
                АВТ<span className="text-amber-400">О</span>МИР
              </span>
              <span className="block text-[10px] text-zinc-500 tracking-widest uppercase -mt-0.5">Автосервис • Тверь</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-amber-400 bg-amber-500/10 shadow-inner'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/70'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* Phone + Admin */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+74822600155"
              className="flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-amber-400 transition-colors group"
            >
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                <Phone className="w-3.5 h-3.5 text-amber-500" />
              </div>
              +7 (4822) 60-01-55
            </a>
            <Link
              to="/admin"
              className="px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-300 border border-zinc-800 hover:border-zinc-600 rounded-lg transition-all"
            >
              Панель
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            aria-label="Открыть меню"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="border-t border-zinc-800/60 px-4 pt-3 pb-4 space-y-1">
          {navLinks.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive ? 'text-amber-400 bg-amber-500/10' : 'text-zinc-300 hover:text-white hover:bg-zinc-800'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="border-t border-zinc-800 pt-3 mt-3 space-y-1">
            <a href="tel:+74822600155" className="flex items-center gap-3 px-4 py-3 text-sm text-zinc-300">
              <Phone className="w-4 h-4 text-amber-500" />
              +7 (4822) 60-01-55
            </a>
            <Link to="/admin" className="block px-4 py-3 text-sm text-zinc-600 hover:text-zinc-400">
              Войти в панель управления
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
