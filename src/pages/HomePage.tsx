import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  Truck,
  ArrowRight,
  CheckCircle2,
  Play,
  Pause,
  Sparkles,
  HeartPulse,
  PackageCheck,
  Clock,
  Building2,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import {
  BLOG_POSTS,
  CLIENT_LOGOS,
  IMPACT_STATS,
  INSTAGRAM_REELS,
} from '../data/siteData';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { openBlogModal, toggleMarqueePaused } from '../store/uiSlice';

export const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const isMarqueePaused = useAppSelector((state) => state.ui.isMarqueePaused);
  const prefersReduced = useReducedMotion();

  const marqueeItems = [
    'Autorizado Hoy · Entregado Hoy',
    'Medicamentos de Alto Costo',
    'Trazabilidad 100% Garantizada',
    'Cobertura en 24 Ciudades',
    'Dispensación Segura y Confiable',
    'Atención Humana y Cercana',
  ];

  return (
    <div className="overflow-x-clip">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative bg-gradient-to-br from-gesti-900 via-gesti-700 to-gesti-cyan text-white pt-10 pb-24 lg:pt-16 lg:pb-32 overflow-hidden">
        {/* Original subtle kinetic watermark pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.09] bg-cover bg-center mix-blend-overlay"
          style={{ backgroundImage: "url('/images/hero-bg-text.png')" }}
          aria-hidden="true"
        />

        {/* Ambient radial light orbs */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-300/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-10 right-10 w-[28rem] h-[28rem] rounded-full bg-cyan-300/20 blur-3xl"
          aria-hidden="true"
        />

        {/* Repeating kinetic background typography */}
        <div
          className="pointer-events-none select-none absolute inset-x-0 top-12 flex justify-between px-8 opacity-[0.07] font-display font-extrabold text-5xl xl:text-7xl tracking-tight whitespace-nowrap overflow-hidden"
          aria-hidden="true"
        >
          <span>AUTORIZADO HOY</span>
          <span>ENTREGADO HOY</span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-sky-100 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-sky-200" />
                <span>Distribuidores Farmacéuticos Autorizados en Colombia</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08]"
              >
                Autorizado hoy,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-white to-cyan-200">
                  entregado hoy.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="text-base sm:text-lg text-sky-100/95 leading-relaxed max-w-xl mx-auto lg:mx-0"
              >
                Especialistas en dispensación segura y logística ágil de medicamentos de{' '}
                <strong className="text-white font-bold">alto costo</strong>, comerciales,
                genéricos y dispositivos médicos con trazabilidad total y calidez humana.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
              >
                <Link
                  to="/contacto"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-white text-gesti-900 hover:bg-sky-50 font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Gestionar Entrega</span>
                  <ArrowRight className="w-4 h-4 text-gesti-600 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/nosotros"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-all duration-300"
                >
                  <span>Conocer GestiMedical</span>
                </Link>
              </motion.div>

              {/* Micro trust pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-sky-100/90"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  Laboratorios reconocidos
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  Conservación garantizada
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  Cumplimiento normativo
                </span>
              </motion.div>
            </div>

            {/* Right Visual Showcase Column */}
            <motion.div
              initial={{ opacity: 0, scale: prefersReduced ? 1 : 0.94, y: prefersReduced ? 0 : 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Glass framed hero team visual */}
                <div className="relative rounded-3xl bg-gradient-to-b from-white/20 to-white/5 backdrop-blur-md border border-white/30 p-3 shadow-2xl overflow-hidden">
                  <div className="relative rounded-2xl overflow-hidden bg-sky-100 aspect-[16/10]">
                    <img
                      src="/images/hero-team.png"
                      alt="Equipo logístico y farmacéutico de GestiMedical entregando medicamentos oportunamente"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gesti-950/55 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs text-white">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gesti-950/75 backdrop-blur-md border border-white/15 font-semibold">
                        <PackageCheck className="w-3.5 h-3.5 text-emerald-400" />
                        Entrega oportuna el mismo día
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Official Capsule Mascot */}
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute -bottom-8 -left-7 z-20 items-center gap-3 rounded-2xl bg-white text-slate-800 p-3 pr-5 shadow-2xl border border-sky-100"
                >
                  <img
                    src="/images/mascot-capsule.png"
                    alt="Mascota GestiMedical"
                    className="w-14 h-16 object-contain drop-shadow"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gesti-600">
                      Compromiso Total
                    </p>
                    <p className="font-display font-bold text-sm text-slate-900">
                      100% Trazabilidad
                    </p>
                    <p className="text-xs text-slate-500">Calidad certificada</p>
                  </div>
                </motion.div>

                {/* Top-right live metric badge */}
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, 8, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                  className="hidden sm:flex absolute -top-5 -right-4 z-20 items-center gap-2.5 rounded-2xl bg-gesti-950/90 backdrop-blur-xl text-white px-4 py-3 shadow-xl border border-sky-400/30"
                >
                  <div className="w-9 h-9 rounded-xl bg-gesti-cyan/20 flex items-center justify-center text-sky-300">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Respuesta Ágil</p>
                    <p className="text-[11px] text-sky-200">24 ciudades activas</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Layered Modern Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-12 sm:h-20"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 48C240 96 480 96 720 56C960 16 1200 12 1440 52V100H0V48Z"
              fill="rgba(255,255,255,0.22)"
            />
            <path
              d="M0 68C300 105 600 24 940 58C1180 82 1340 78 1440 62V100H0V68Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      {/* ==================== DISPENSACIÓN & LOGÍSTICA ==================== */}
      <section className="py-20 lg:py-28 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-gesti-700 text-xs font-bold uppercase tracking-wider">
              <HeartPulse className="w-3.5 h-3.5" />
              Nuestros Pilares Operativos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Excelencia farmacéutica y logística integrada
            </h2>
            <p className="text-slate-600 text-base">
              Combinamos alianzas directas con laboratorios reconocidos y una red de distribución
              diseñada para responder el mismo día de tu autorización.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card 1: Dispensación */}
            <Reveal direction="right" delay={0.05}>
              <div className="group h-full rounded-3xl bg-white p-8 sm:p-10 border border-slate-200/80 hover:border-gesti-400/70 shadow-card hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
                <div
                  className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full bg-sky-50 group-hover:bg-sky-100/80 transition-colors duration-300"
                  aria-hidden="true"
                />

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gesti-700 to-gesti-cyan text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-sky-50 text-gesti-700 text-xs font-bold border border-sky-200/70">
                      Alto Costo &amp; Especializados
                    </span>
                  </div>

                  <div>
                    <div className="w-12 h-1 rounded-full bg-gesti-cyan mb-3" />
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                      Dispensación
                    </h3>
                  </div>

                  <div className="space-y-4 text-slate-600 leading-relaxed text-[15px]">
                    <p>
                      Somos distribuidores autorizados en Colombia de las marcas de laboratorios
                      más reconocidas, buscando con ello satisfacer las necesidades de los
                      productos llamados de{' '}
                      <strong className="text-gesti-900 font-bold">ALTO COSTO</strong>.
                    </p>
                    <p>
                      La idea de esta alianza es ofrecer un excelente precio con todos los
                      estándares de calidad y trazabilidad, de tal manera que los productos que se
                      adquieren cumplan con todas las condiciones exigidas por la ley.
                    </p>
                    <p>
                      Además, garantizamos un proceso de dispensación seguro, ágil y confiable,
                      enfocado siempre en el bienestar integral del paciente.
                    </p>
                  </div>
                </div>

                <div className="relative pt-6 mt-6 border-t border-slate-100 flex flex-wrap gap-2">
                  {['Laboratorios Autorizados', 'Cumplimiento Legal', 'Trazabilidad Certificada'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-gesti-600" />
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </Reveal>

            {/* Card 2: Logística */}
            <Reveal direction="left" delay={0.12}>
              <div className="group h-full rounded-3xl bg-white p-8 sm:p-10 border border-slate-200/80 hover:border-gesti-400/70 shadow-card hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
                <div
                  className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full bg-cyan-50 group-hover:bg-cyan-100/80 transition-colors duration-300"
                  aria-hidden="true"
                />

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gesti-cyan to-emerald-500 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                      <Truck className="w-7 h-7" />
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200/70">
                      Entrega Mismo Día
                    </span>
                  </div>

                  <div>
                    <div className="w-12 h-1 rounded-full bg-emerald-500 mb-3" />
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                      Logística
                    </h3>
                  </div>

                  <div className="space-y-4 text-slate-600 leading-relaxed text-[15px]">
                    <p>
                      Contamos con un sistema logístico eficiente que garantiza la entrega oportuna
                      de los medicamentos autorizados, cumpliendo con los más altos estándares de
                      calidad, conservación y trazabilidad.
                    </p>
                    <p>
                      Nuestro compromiso es asegurar que cada entrega llegue en el momento adecuado
                      y en condiciones óptimas para el paciente.
                    </p>
                    <p>
                      Nuestra logística está diseñada para responder con agilidad a cada solicitud,
                      permitiendo la entrega de medicamentos en tiempos oportunos,{' '}
                      <strong className="text-gesti-900 font-bold">
                        incluso el mismo día de su autorización.
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="relative pt-6 mt-6 border-t border-slate-100 flex flex-wrap gap-2">
                  {['Conservación Óptima', 'Respuesta Inmediata', 'Cobertura Nacional'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== INFINITE BRAND MARQUEE ==================== */}
      <section
        aria-label="Cinta informativa GestiMedical"
        className="py-5 bg-white border-y border-slate-200/80 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 mb-2 flex justify-end">
          {/* Accessible WCAG 2.2.2 Pause/Play control */}
          <button
            type="button"
            onClick={() => dispatch(toggleMarqueePaused())}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-gesti-700 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 transition-colors"
          >
            {isMarqueePaused ? (
              <>
                <Play className="w-3 h-3" />
                <span>Reanudar cinta</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" />
                <span>Pausar cinta</span>
              </>
            )}
          </button>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="gesti-marquee-track items-center gap-10 py-2"
            data-paused={isMarqueePaused ? 'true' : 'false'}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="flex items-center gap-10 shrink-0 pr-10"
              >
                {marqueeItems.map((text) => (
                  <div key={`${dup}-${text}`} className="flex items-center gap-6 shrink-0">
                    <BrandLogo className="scale-90 opacity-90" />
                    <span className="px-3.5 py-1 rounded-full bg-sky-50 text-gesti-700 text-xs font-semibold border border-sky-100">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ANIMATED IMPACT STATS ==================== */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_STATS.map((stat) => (
              <StaggerItem key={stat.id}>
                <div className="h-full rounded-3xl bg-white p-7 border border-slate-200/80 shadow-card hover:border-gesti-300 transition-all duration-300 text-center space-y-2">
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gesti-800 to-gesti-cyan">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-gesti-600 pt-1">
                    {stat.label}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">{stat.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ==================== EMOTIONAL PURPOSE BANNER ==================== */}
      <section className="py-6 px-4 sm:px-6 bg-slate-50">
        <Reveal className="max-w-7xl mx-auto">
          <div className="relative rounded-[2rem] bg-gradient-to-r from-gesti-950 via-gesti-900 to-gesti-800 text-white px-6 py-16 sm:px-14 sm:py-20 overflow-hidden shadow-2xl">
            <div
              className="pointer-events-none absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-gesti-cyan/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-16 -top-16 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <div className="flex justify-center">
                <BrandLogo variant="light" className="scale-110" />
              </div>
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Detrás de cada entrega, hay un equipo que se{' '}
                <span className="text-sky-300 underline decoration-gesti-cyan/60 decoration-4 underline-offset-8">
                  preocupa por ti.
                </span>
              </h2>
              <p className="text-sky-100/85 text-sm sm:text-base max-w-xl mx-auto">
                En GestiMedical no solo entregamos medicamentos: entregamos tranquilidad, respaldo
                clínico y acompañamiento oportuno para ti y tus seres queridos.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gesti-cyan hover:bg-sky-400 text-white font-bold text-sm shadow-glow transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Hablar con un especialista</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ==================== NOTICIAS, REELS Y TIPS ==================== */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {/* Header */}
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-gesti-700 text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                Noticias y Tips de Salud
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Educación, bienestar y comunidad en movimiento
              </h2>
              <p className="text-slate-600">
                En GestiMedical cuidamos de ti dentro y fuera de cada fórmula médica. Explora
                nuestras cápsulas en video y guías prácticas de salud.
              </p>
            </div>

            <Link
              to="/blog"
              className="group self-start md:self-auto inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gesti-cyan hover:bg-gesti-600 text-white font-bold text-sm shadow-md transition-all duration-300"
            >
              <span>Visitar Blog Completo</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          {/* 3 Official Vertical Reel Cards */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {INSTAGRAM_REELS.map((reel) => (
              <StaggerItem key={reel.id}>
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block rounded-3xl overflow-hidden aspect-[9/14] bg-gesti-950 shadow-card hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5"
                >
                  <img
                    src={reel.image}
                    alt={reel.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gesti-950/90 via-gesti-950/20 to-transparent" />

                  {/* Top badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/25">
                      {reel.badge}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-white/25 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-gesti-cyan transition-colors">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Bottom caption */}
                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                    <h3 className="font-display text-xl font-bold leading-snug">{reel.title}</h3>
                    <p className="text-xs sm:text-sm text-sky-100/90 line-clamp-2">
                      {reel.subtitle}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-300 pt-1">
                      Ver en Instagram <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Featured Blog Articles Preview */}
          <div className="pt-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Lecturas recomendadas del Blog
              </h3>
              <Link
                to="/blog"
                className="text-sm font-semibold text-gesti-700 hover:text-gesti-900 inline-flex items-center gap-1"
              >
                Ver los 8 artículos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOG_POSTS.slice(0, 3).map((post) => (
                <StaggerItem key={post.id}>
                  <article className="h-full rounded-2xl bg-white border border-slate-200/80 hover:border-gesti-300 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
                    <div className="h-44 overflow-hidden bg-slate-100 relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-gesti-950/75 backdrop-blur-sm text-white text-[11px] font-semibold">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-display font-bold text-slate-900 text-lg leading-snug line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-sm text-slate-600 line-clamp-2">{post.excerpt}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => dispatch(openBlogModal(post.id))}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-gesti-600 hover:text-gesti-800"
                      >
                        Leer guía rápida <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ==================== NUESTROS PRINCIPALES CLIENTES ==================== */}
      <section className="py-20 bg-white border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5 text-gesti-600" />
              Respaldo Institucional
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Nuestros Principales Clientes
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Las principales compañías aseguradoras del país confían en nuestra capacidad
              logística, ética y cumplimiento normativo.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {CLIENT_LOGOS.map((client) => (
              <StaggerItem key={client.name}>
                <div className="group rounded-3xl bg-slate-50/80 hover:bg-white p-8 border border-slate-200/80 hover:border-sky-200 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col items-center justify-center gap-4">
                  <div className="h-20 flex items-center justify-center px-4">
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      className="max-h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-500 group-hover:text-gesti-700 transition-colors">
                    {client.tag}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
};
