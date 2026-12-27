import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsappUrl } from '../config/contactLinks';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = getWhatsappUrl(
    'Hi NOVJAX, I would like to ask about a project.',
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="md:hidden fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg shadow-black/20 dark:shadow-black/50 border border-white/15 transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <MessageCircle className="w-6 h-6" aria-hidden="true" />
    </a>
  );
};
