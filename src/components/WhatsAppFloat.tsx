import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export const WhatsAppFloat: React.FC = () => {
  const url = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
    'Hola GestiMedical, me gustaría recibir orientación sobre mis medicamentos.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a GestiMedical por WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:px-5 sm:py-3.5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
    >
      <MessageCircle className="w-6 h-6 fill-white/15" />
      <span className="hidden sm:inline text-sm font-bold tracking-tight">
        ¿Necesitas ayuda hoy?
      </span>
    </a>
  );
};
