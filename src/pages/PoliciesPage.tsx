import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, CheckCircle2, Mail, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, POLICIES_SECTIONS } from '../data/siteData';
import { Reveal } from '../components/MotionPrimitives';

export const PoliciesPage: React.FC = () => {
  return (
    <div className="overflow-x-clip">
      {/* ==================== HERO POLÍTICAS ==================== */}
      <section className="relative bg-gradient-to-br from-gesti-950 via-gesti-900 to-gesti-800 text-white pt-16 pb-24 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-4">
          <Reveal className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-xs font-semibold text-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Ley 1581 de 2012 · Decreto Reglamentario 1074 de 2015</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Política de Tratamiento de Datos Personales
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-sky-100/85 text-sm sm:text-base max-w-2xl mx-auto">
              {COMPANY_INFO.legalName} (NIT {COMPANY_INFO.nit}), en calidad de responsable del
              tratamiento, presenta sus lineamientos oficiales de privacidad, seguridad y Habeas
              Data.
            </p>
          </Reveal>
        </div>

        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-14"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 40C420 75 980 5 1440 38V70H0V40Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* ==================== CONTENT + STICKY INDEX ==================== */}
      <section className="py-14 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Table of Contents */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-3xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-gesti-800 font-display font-bold text-base">
                <FileText className="w-5 h-5 text-gesti-cyan" />
                <span>Índice Normativo</span>
              </div>
              <nav aria-label="Secciones de la política" className="space-y-1">
                {POLICIES_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm text-slate-600 hover:text-gesti-800 hover:bg-sky-50 font-medium transition-colors"
                  >
                    <span className="font-mono text-[11px] font-bold text-gesti-600">
                      {sec.number}
                    </span>
                    <span className="truncate">{sec.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-3xl bg-gesti-950 text-white p-6 space-y-3 shadow-md">
              <h2 className="font-display font-bold text-lg">¿Deseas ejercer tus derechos?</h2>
              <p className="text-xs text-sky-100/85 leading-relaxed">
                Como titular puedes consultar, actualizar, rectificar o solicitar la supresión de
                tus datos a través de nuestros canales oficiales de Habeas Data.
              </p>
              <div className="pt-1 flex flex-col gap-2">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=Solicitud%20Habeas%20Data%20-%20Ley%201581`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gesti-cyan hover:bg-sky-400 text-white font-bold text-xs transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {COMPANY_INFO.email}
                </a>
                <Link
                  to="/contacto"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-sky-100 font-semibold text-xs transition-colors"
                >
                  Ir a formulario PQRS <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Document Sections */}
          <div className="lg:col-span-8 space-y-6">
            {POLICIES_SECTIONS.map((sec) => (
              <Reveal key={sec.id}>
                <section
                  id={sec.id}
                  className="scroll-mt-28 rounded-3xl bg-white p-7 sm:p-9 border border-slate-200/80 shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-xl bg-sky-50 text-gesti-700 font-mono text-xs font-extrabold border border-sky-200/70">
                      {sec.number}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      {sec.title}
                    </h2>
                  </div>

                  <div className="space-y-3 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                    {sec.content.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {sec.bullets ? (
                    <ul className="grid grid-cols-1 gap-2.5 pt-2">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-gesti-cyan shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
