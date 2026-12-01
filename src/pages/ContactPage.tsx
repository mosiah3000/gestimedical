import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
  Headphones,
  Building2,
  RotateCcw,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { Reveal } from '../components/MotionPrimitives';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  completeContactSubmit,
  resetContactStatus,
  startContactSubmit,
} from '../store/uiSlice';

export const ContactPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const contactStatus = useAppSelector((state) => state.ui.contactStatus);
  const lastSubmission = useAppSelector((state) => state.ui.lastSubmission);

  const [fullName, setFullName] = useState('');
  const [entityOrEps, setEntityOrEps] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Dispensación de fórmula médica');
  const [message, setMessage] = useState('');
  const [acceptedPolicy, setAcceptedPolicy] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(startContactSubmit());

    window.setTimeout(() => {
      dispatch(
        completeContactSubmit({
          id: Date.now().toString(),
          fullName,
          entityOrEps,
          email,
          phone,
          subject,
          message,
          createdAt: new Date().toLocaleTimeString('es-CO', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        })
      );
    }, 550);
  };

  return (
    <div className="overflow-x-clip">
      {/* ==================== HERO CONTACTO ==================== */}
      <section className="relative bg-gradient-to-r from-gesti-950 via-gesti-800 to-gesti-700 text-white pt-16 pb-24 overflow-hidden">
        <div
          className="pointer-events-none absolute -right-20 -top-20 w-96 h-96 rounded-full bg-gesti-cyan/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-4">
          <Reveal className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold text-sky-200">
            <Headphones className="w-4 h-4" />
            <span>Atención Oportuna a Pacientes y Aseguradoras</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
              Contacto
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-sky-100/90 max-w-xl mx-auto text-base sm:text-lg">
              Estamos listos para acompañarte en la autorización, dispensación y entrega oportuna
              de tus medicamentos.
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
            <path d="M0 30C420 80 1020 0 1440 42V70H0V30Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* ==================== FORM + CONTACT DETAILS ==================== */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form: ¡Hablemos! */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-8 sm:p-10 border border-slate-200/80 shadow-card">
              <div className="space-y-2 mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-gesti-600">
                  Canal Directo
                </span>
                <h2 className="font-display text-3xl font-extrabold text-slate-900">
                  ¡Hablemos!
                </h2>
                <p className="text-sm text-slate-600">
                  Déjanos tus datos y requerimiento; nuestro equipo de gestión farmacéutica se
                  comunicará contigo a la brevedad.
                </p>
              </div>

              {contactStatus === 'succeeded' && lastSubmission ? (
                <div className="rounded-2xl bg-emerald-50/90 border border-emerald-200 p-6 sm:p-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        ¡Solicitud preparada, {lastSubmission.fullName}!
                      </h3>
                      <p className="text-sm text-slate-600">
                        Registramos tu mensaje sobre <strong>{lastSubmission.subject}</strong> a
                        las {lastSubmission.createdAt}. Para atención inmediata con nuestra mesa
                        operativa, puedes enviarlo con un clic por WhatsApp o correo directo:
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                        `Hola GestiMedical, soy ${lastSubmission.fullName} (${
                          lastSubmission.entityOrEps || 'Paciente'
                        }). Motivo: ${lastSubmission.subject}. Tel: ${lastSubmission.phone}. Mensaje: ${
                          lastSubmission.message
                        }`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Enviar ahora por WhatsApp
                    </a>

                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        `${lastSubmission.subject} - ${lastSubmission.fullName}`
                      )}&body=${encodeURIComponent(
                        `Nombre: ${lastSubmission.fullName}\nAseguradora/Entidad: ${lastSubmission.entityOrEps}\nTeléfono: ${lastSubmission.phone}\nEmail: ${lastSubmission.email}\n\nMensaje:\n${lastSubmission.message}`
                      )}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gesti-800 hover:bg-gesti-900 text-white font-semibold text-sm transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Enviar a {COMPANY_INFO.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      dispatch(resetContactStatus());
                      setMessage('');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Nombre Completo *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ej. María Fernanda Gómez"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-gesti-500 focus:outline-none focus:ring-2 focus:ring-gesti-500/20 transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-entity"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Aseguradora / Entidad
                      </label>
                      <input
                        id="contact-entity"
                        type="text"
                        value={entityOrEps}
                        onChange={(e) => setEntityOrEps(e.target.value)}
                        placeholder="Ej. Seguros Bolívar, Seguros Alfa..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-gesti-500 focus:outline-none focus:ring-2 focus:ring-gesti-500/20 transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Correo Electrónico *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@correo.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-gesti-500 focus:outline-none focus:ring-2 focus:ring-gesti-500/20 transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Teléfono / Celular *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ej. 312 784 6215"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-gesti-500 focus:outline-none focus:ring-2 focus:ring-gesti-500/20 transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Tipo de Solicitud
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-gesti-500 focus:outline-none focus:ring-2 focus:ring-gesti-500/20 transition"
                    >
                      <option value="Dispensación de fórmula médica">
                        Dispensación de fórmula médica
                      </option>
                      <option value="Seguimiento de entrega">Seguimiento de entrega</option>
                      <option value="Convenio o alianza comercial">
                        Convenio o alianza comercial
                      </option>
                      <option value="PQRS / Protección de datos">
                        PQRS / Protección de datos (Ley 1581)
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Mensaje o Detalle *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Cuéntanos ciudad de entrega, medicamento requerido o inquietud..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-gesti-500 focus:outline-none focus:ring-2 focus:ring-gesti-500/20 transition resize-y"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={acceptedPolicy}
                      onChange={(e) => setAcceptedPolicy(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-gesti-600 focus:ring-gesti-500"
                    />
                    <span>
                      Autorizo el tratamiento de mis datos personales conforme a la{' '}
                      <Link to="/politicas" className="text-gesti-700 font-semibold underline">
                        Política de Tratamiento de Datos (Ley 1581 de 2012)
                      </Link>{' '}
                      de GESTIMEDICAL S.A.S.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={contactStatus === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-gesti-700 to-gesti-cyan hover:from-gesti-800 hover:to-gesti-600 text-white font-bold text-sm shadow-lg hover:shadow-glow transition-all disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {contactStatus === 'submitting' ? 'Procesando solicitud...' : 'Enviar Mensaje'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Right Column: Información de Contacto */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white p-8 border border-slate-200/80 shadow-card space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gesti-600">
                  Sedes Oficiales
                </span>
                <h2 className="font-display text-2xl font-extrabold text-slate-900 mt-1">
                  Información de Contacto
                </h2>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-sky-50 text-gesti-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm">
                      Dirección Sede Madelena
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">{COMPANY_INFO.addressMadelena}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-sky-50 text-gesti-700 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm">
                      Sede Principal Administrativa
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">{COMPANY_INFO.addressPrincipal}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-sky-50 text-gesti-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm">Email</h3>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm text-gesti-700 hover:underline font-medium mt-0.5 block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-sky-50 text-gesti-700 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm">Teléfonos</h3>
                    <p className="text-sm text-slate-600 mt-0.5">
                      <a
                        href={`tel:${COMPANY_INFO.phoneLandline.replace(/\s+/g, '')}`}
                        className="hover:text-gesti-700 font-medium"
                      >
                        {COMPANY_INFO.phoneLandline}
                      </a>{' '}
                      <span className="text-slate-300">|</span>{' '}
                      <a
                        href={`tel:${COMPANY_INFO.phoneMobile.replace(/\s+/g, '')}`}
                        className="hover:text-gesti-700 font-medium"
                      >
                        {COMPANY_INFO.phoneMobile}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                    'Hola GestiMedical, deseo recibir atención personalizada.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Escribir por WhatsApp Oficial
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ==================== INTERACTIVE GOOGLE MAP ==================== */}
        <Reveal className="max-w-7xl mx-auto px-6 pt-12">
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-card bg-slate-200 h-[400px] sm:h-[460px]">
            <iframe
              title="Ubicación GestiMedical Madelena Bogotá"
              src={COMPANY_INFO.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-4 right-4">
              <a
                href={COMPANY_INFO.googleMapsOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/95 hover:bg-white text-gesti-900 font-bold text-xs shadow-lg border border-slate-200 transition-all"
              >
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-gesti-600" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
