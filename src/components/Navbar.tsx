import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Phone,
  Menu,
  X,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/siteData';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setMobileMenuOpen, toggleMobileMenu } from '../store/uiSlice';

const NAV_ITEMS = [
  { label: 'Inicio', path: '/' },
  { label: 'Nosotros', path: '/nosotros' },
  { label: 'Contacto', path: '/contacto' },
  { label: 'Blog', path: '/blog' },
  { label: 'Políticas', path: '/politicas' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const location = useLocation();
  const dispatch = useAppDispatch();
  const isMobileMenuOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    dispatch(setMobileMenuOpen(false));
  }, [location.pathname, dispatch]);

  return (
    <>
      {/* Top subtle clinical trust bar */}
      <div
        className={`hidden lg:block bg-gesti-950 text-sky-100/90 text-xs transition-all duration-300 overflow-hidden ${
          isScrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 font-medium text-sky-300">
              <Clock className="w-3.5 h-3.5" />
              Autorizado hoy · Entregado hoy
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              Cobertura en 24 ciudades de Colombia
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Trazabilidad &amp; Alto Costo
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${COMPANY_INFO.phoneLandline.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              ({COMPANY_INFO.phoneLandline})
            </a>
            <span className="text-white/20">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hover:text-white transition-colors"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Modern Sticky Floating Capsule Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-2.5 px-3 sm:px-6' : 'py-3.5 px-4 sm:px-6 bg-white/75 backdrop-blur-md border-b border-slate-200/60'
        }`}
      >
        {/* Scroll progress accent line */}
        <div className="scroll-progress-bar fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-gesti-600 via-gesti-cyan to-emerald-400 z-50 pointer-events-none opacity-80" />

        <div
          className={`max-w-7xl mx-auto transition-all duration-300 ${
            isScrolled
              ? 'bg-white/88 backdrop-blur-xl border border-sky-100/90 shadow-glass rounded-2xl px-4 sm:px-6 py-2.5'
              : 'px-1 sm:px-2 py-0.5'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              to="/"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gesti-500 rounded-xl"
              aria-label="Ir al inicio de GestiMedical"
            >
              <BrandLogo />
            </Link>

            {/* Desktop Pill Navigation with Framer Motion magnetic indicator */}
            <nav
              aria-label="Navegación principal"
              onMouseLeave={() => setHoveredPath(null)}
              className="hidden md:flex items-center bg-slate-100/85 p-1.5 rounded-full border border-slate-200/70"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onMouseEnter={() => setHoveredPath(item.path)}
                    className={`relative px-4 lg:px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 hover:text-gesti-800'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-gesti-700 to-gesti-cyan shadow-sm"
                      />
                    ) : hoveredPath === item.path ? (
                      <motion.span
                        layoutId="hoverNavPill"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        className="absolute inset-0 rounded-full bg-white/90"
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Right Action CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                  'Hola GestiMedical, deseo consultar sobre la gestión y entrega de mis medicamentos.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-gesti-900 hover:bg-gesti-800 text-white px-4 lg:px-5 py-2.5 text-sm font-semibold shadow-sm hover:shadow-glow transition-all duration-300"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>Línea Pacientes</span>
                <ArrowUpRight className="w-4 h-4 text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => dispatch(toggleMobileMenu())}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 hover:bg-sky-50 text-gesti-900 border border-slate-200/80 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="md:hidden max-w-7xl mx-auto mt-2 bg-white/95 backdrop-blur-xl rounded-2xl border border-sky-100 shadow-xl p-4 overflow-hidden"
            >
              <nav aria-label="Menú móvil" className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.path === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.path);
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-gesti-700 to-gesti-cyan text-white shadow-sm'
                          : 'text-slate-700 hover:bg-sky-50'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-70" />
                    </NavLink>
                  );
                })}
              </nav>

              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                    'Hola GestiMedical, necesito información sobre dispensación de medicamentos.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Atención por WhatsApp ({COMPANY_INFO.phoneMobile})
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phoneLandline.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-100 text-slate-700 font-medium text-sm"
                >
                  <Phone className="w-4 h-4 text-gesti-600" />
                  PBX Bogotá: {COMPANY_INFO.phoneLandline}
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
};
