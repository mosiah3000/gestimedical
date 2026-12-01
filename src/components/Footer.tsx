import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  Facebook,
  Instagram,
  ArrowUpRight,
  HeartHandshake,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/siteData';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gesti-950 text-slate-300 overflow-hidden">
      {/* Top decorative wave border */}
      <div className="w-full overflow-hidden leading-none text-slate-50">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-12 preserve-3d"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0H1440V22C1200 56 960 56 720 28C480 0 240 0 0 28V0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-gesti-cyan/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
              Comercializadora y dispensadora autorizada de medicamentos de{' '}
              <strong className="text-white font-semibold">alto costo</strong>, genéricos,
              comerciales, dispositivos médicos y productos naturales en toda Colombia.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-sky-300">
              <HeartHandshake className="w-4 h-4 text-gesti-cyan" />
              <span>Autorizado hoy · Entregado hoy</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-white font-semibold text-sm uppercase tracking-wider">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Inicio', to: '/' },
                { label: 'Nosotros', to: '/nosotros' },
                { label: 'Contacto', to: '/contacto' },
                { label: 'Blog y Salud', to: '/blog' },
                { label: 'Políticas Ley 1581', to: '/politicas' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-sky-300 transition-colors"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-display text-white font-semibold text-sm uppercase tracking-wider">
              Sedes y Contacto
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gesti-cyan shrink-0 mt-1" />
                <div>
                  <span className="block text-white font-medium">Sede Atención (Madelena)</span>
                  <span className="text-slate-400">{COMPANY_INFO.addressMadelena}</span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gesti-cyan shrink-0" />
                <span>
                  {COMPANY_INFO.phoneLandline} &middot; {COMPANY_INFO.phoneMobile}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gesti-cyan shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-sky-300 transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social & Normative */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-white font-semibold text-sm uppercase tracking-wider">
              Síguenos
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook oficial de GestiMedical"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gesti-cyan text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial de GestiMedical"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Protección de Datos</span>
              </div>
              <p>Cumplimiento Ley 1581 de 2012 · NIT {COMPANY_INFO.nit}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>Copyright &copy; 2026 {COMPANY_INFO.legalName} Todos los derechos reservados.</p>
          <Link
            to="/politicas"
            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium"
          >
            Política de Tratamiento de Datos Personales
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
