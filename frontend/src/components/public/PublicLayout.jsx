import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { business, whatsappLink } from '../../config/business';
import Icon from './Icon';

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/galeria', label: 'Galería' },
  { to: '/contacto', label: 'Contacto' },
];

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-accent-300 to-accent-600 text-gray-900 shadow-lg shadow-accent-500/20">
        <Icon name="scissors" size={20} />
      </span>
      <span className="leading-tight">
        <span className="block text-[11px] font-medium uppercase tracking-[0.25em] text-gray-400">Barbería</span>
        <span className="block font-display text-lg font-bold text-white">{business.shortName}</span>
      </span>
    </Link>
  );
}

export default function PublicLayout({ children }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'text-accent-300' : 'text-gray-300 hover:text-white'}`;

  return (
    <div className="flex min-h-screen flex-col bg-gray-900 text-gray-100">
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all ${
          scrolled || open ? 'border-b border-white/5 bg-gray-900/85 backdrop-blur-lg' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-300 hover:text-white">
              Ingresar
            </Link>
            <Link to="/servicios#reservar" className="btn-gold">
              Reservar cita
            </Link>
          </div>
          <button className="rounded-lg p-2 text-gray-200 md:hidden" onClick={() => setOpen(!open)} aria-label="Menú" aria-expanded={open}>
            <Icon name={open ? 'x' : 'menu'} size={24} />
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-white/5 px-5 pb-5 pt-2 md:hidden">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/login" className="px-3 py-2 text-sm text-gray-300">
              Ingresar
            </Link>
            <Link to="/servicios#reservar" className="btn-gold mt-2">
              Reservar cita
            </Link>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-white/5 bg-gray-850">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-gray-400">{business.tagline}.</p>
          </div>
          <div className="text-sm">
            <h3 className="text-sm font-semibold text-white">Horario</h3>
            {business.hours.map((h) => (
              <p key={h.label} className="mt-3 text-gray-400">
                {h.label}
                <br />
                <span className="text-accent-300">
                  {h.open} – {h.close}
                </span>
              </p>
            ))}
          </div>
          <div className="text-sm">
            <h3 className="text-sm font-semibold text-white">Contacto</h3>
            <p className="mt-3 flex items-center gap-2 text-gray-400">
              <Icon name="pin" size={16} /> {business.city}
            </p>
            <a href={whatsappLink('Hola, tengo una consulta.')} className="mt-2 flex items-center gap-2 text-gray-400 hover:text-accent-300">
              <Icon name="phone" size={16} /> {business.phoneLabel}
            </a>
          </div>
        </div>
        <p className="border-t border-white/5 py-5 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} {business.name}
        </p>
      </footer>

      <a
        href={whatsappLink('Hola, quiero reservar una cita.')}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 transition hover:scale-105"
        aria-label="Escribir por WhatsApp"
      >
        <Icon name="chat" size={26} />
      </a>
    </div>
  );
}
