import React from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Target,
  Eye,
  HeartHandshake,
  Sparkles,
  CheckCircle2,
  Award,
  ArrowRight,
  Pill,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const PRODUCT_LINES = [
  'Medicamentos Genéricos',
  'Medicamentos Comerciales',
  'Medicamentos de Alto Costo',
  'Dispositivos Médicos',
  'Productos Naturales',
];

const COMMITMENTS = [
  'Entregas oportunas en todo el territorio nacional',
  'Condiciones óptimas de almacenamiento y conservación',
  'Procesos seguros, auditables y 100% trazables',
  'Un servicio profundamente humano, empático y cercano',
];

const DIFFERENTIATORS = [
  'Procesos ágiles y tecnológicamente eficientes',
  'Alianzas directas con laboratorios reconocidos',
  'Cumplimiento estricto de las normativas legales vigentes',
  'Enfoque integral centrado en el bienestar del paciente',
  'Entrega oportuna de medicamentos autorizados',
];

export const AboutPage: React.FC = () => {
  return (
    <div className="overflow-x-clip">
      {/* ==================== HERO NOSOTROS ==================== */}
      <section className="relative bg-gradient-to-br from-gesti-950 via-gesti-800 to-gesti-cyan text-white pt-16 pb-24 lg:pt-20 lg:pb-28 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 left-1/3 w-96 h-96 rounded-full bg-sky-300/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-6">
          <Reveal className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold text-sky-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Excelencia en Talento Humano y Tecnología</span>
          </Reveal>

          <Reveal delay={0.08} className="flex justify-center">
            <div className="p-5 px-8 rounded-3xl bg-white shadow-2xl border border-sky-100">
              <BrandLogo className="scale-110" />
            </div>
          </Reveal>

          <Reveal delay={0.14} className="space-y-3 max-w-2xl mx-auto pt-2">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Comprometidos con tu salud y calidad de vida
            </h1>
            <p className="text-sky-100/90 text-base sm:text-lg">
              Conoce la historia, misión, visión y valores que impulsan cada entrega en{' '}
              <strong className="text-white">GESTIMEDICAL S.A.S.</strong>
            </p>
          </Reveal>
        </div>

        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-12 sm:h-16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 40C360 95 1080 -10 1440 48V80H0V40Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      {/* ==================== ¿QUIÉNES SOMOS? ==================== */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="rounded-3xl bg-white p-8 sm:p-12 border border-slate-200/80 shadow-card space-y-8">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="flex items-center gap-1 text-amber-400" aria-label="Calificación 5 estrellas">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gesti-700">
                ¿Quiénes Somos?
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                <strong className="text-slate-900 font-bold">GESTIMEDICAL S.A.S.</strong> es una
                comercializadora de medicamentos{' '}
                <strong className="text-gesti-800 font-semibold">
                  genéricos, comerciales, alto costo, dispositivos médicos y productos naturales
                </strong>{' '}
                de las más prestigiosas y reconocidas marcas de laboratorios de distribución en el
                país, todos ellos conservando los estándares de calidad y cumplimiento de las
                normas legales vigentes de nuestra legislación.
              </p>
              <p>
                Nuestro objeto social es la comercialización de productos farmacéuticos orientados
                a brindar siempre el mejor servicio integral.
              </p>
              <p>
                Somos una organización con{' '}
                <strong className="text-slate-900 font-semibold">
                  excelencia en talento humano y tecnología
                </strong>
                , con el propósito de entregar a nuestros clientes todo aquello que necesitan para
                garantizar una atención oportuna, ética y de calidad superior.
              </p>
            </div>

            {/* Product lines pills */}
            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
                Portafolio Autorizado
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {PRODUCT_LINES.map((line) => (
                  <span
                    key={line}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-50 text-gesti-800 text-xs sm:text-sm font-semibold border border-sky-200/70"
                  >
                    <Pill className="w-3.5 h-3.5 text-gesti-cyan" />
                    {line}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== MISIÓN & VISIÓN ==================== */}
      <section className="py-8 lg:py-12 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal direction="right">
            <div className="h-full rounded-3xl bg-white p-8 sm:p-10 border border-slate-200/80 shadow-card hover:border-gesti-300 transition-all space-y-5">
              <div className="w-13 h-13 w-12 h-12 rounded-2xl bg-gradient-to-br from-gesti-700 to-gesti-cyan text-white flex items-center justify-center shadow-md">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-gesti-700">
                Nuestra Misión
              </h2>
              <p className="text-slate-600 leading-relaxed text-[15.5px]">
                <strong className="text-slate-900">GESTIMEDICAL S.A.S.</strong> es una compañía
                transparente, ética, eficaz y con responsabilidad social dedicada a dispensar y
                comercializar productos farmacéuticos con el mejor servicio a nuestros clientes de
                una manera rápida y confiable, empleando las herramientas adecuadas para satisfacer
                sus necesidades y aportando a una mejor calidad de vida.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="h-full rounded-3xl bg-white p-8 sm:p-10 border border-slate-200/80 shadow-card hover:border-gesti-300 transition-all space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gesti-cyan to-emerald-500 text-white flex items-center justify-center shadow-md">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  Horizonte 2030
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-gesti-700">
                Nuestra Visión
              </h2>
              <p className="text-slate-600 leading-relaxed text-[15.5px]">
                Para el año <strong className="text-slate-900">2030</strong> ser la mejor
                alternativa de uso y gestión de medicamentos, asumiendo un liderazgo integral,
                corporativo, económico y social, ampliando nuestros mercados e incrementando
                permanentemente el portafolio de productos para atender las necesidades que se
                presenten a nuestros clientes y usuarios.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== COMPROMISO & DIFERENCIADORES ==================== */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Nuestro Compromiso */}
          <Reveal>
            <div className="h-full rounded-3xl bg-gradient-to-br from-gesti-950 to-gesti-800 text-white p-8 sm:p-10 shadow-xl space-y-6">
              <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-bold uppercase tracking-wider">
                <HeartHandshake className="w-4 h-4" />
                <span>Vocación Humana</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Nuestro Compromiso
              </h3>
              <p className="text-sky-100/90 text-sm sm:text-base leading-relaxed">
                En GestiMedical entendemos que detrás de cada medicamento hay una persona y una
                familia que lo necesita. Por eso trabajamos cada día para garantizar:
              </p>
              <StaggerContainer className="space-y-3.5 pt-2">
                {COMMITMENTS.map((item) => (
                  <StaggerItem key={item}>
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/10 border border-white/10">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base font-medium text-white">{item}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </Reveal>

          {/* Lo Que Nos Diferencia */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl bg-white p-8 sm:p-10 border border-slate-200/80 shadow-card space-y-6">
              <div className="inline-flex items-center gap-2 text-gesti-600 text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>Sello de Calidad</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Lo Que Nos Diferencia
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Nuestra operación integra rigor regulatorio y cercanía asistencial en cada etapa:
              </p>
              <StaggerContainer className="space-y-3 pt-1">
                {DIFFERENTIATORS.map((item) => (
                  <StaggerItem key={item}>
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 hover:border-sky-200 transition-colors">
                      <CheckCircle2 className="w-5 h-5 text-gesti-cyan shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base font-medium text-slate-800">
                        {item}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </Reveal>
        </div>

        {/* Closing Purpose Statement */}
        <Reveal className="max-w-4xl mx-auto px-6 pt-16 text-center space-y-5">
          <div className="flex justify-center gap-1 text-amber-400" aria-hidden="true">
            {[...Array(5)].map((_, idx) => (
              <Star key={idx} className="w-5 h-5 fill-amber-400" />
            ))}
          </div>
          <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-gesti-700 leading-snug">
            “En GestiMedical trabajamos con un propósito claro: hacer que el acceso a los
            medicamentos sea más fácil, seguro y confiable para todos.”
          </blockquote>
          <div className="pt-2">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gesti-800 hover:bg-gesti-900 text-white font-bold text-sm shadow-lg transition-all hover:-translate-y-0.5"
            >
              <span>Contáctanos hoy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
