import { MessageCircle } from 'lucide-react';
import { GYM_CONFIG } from '../constants';

export function WhatsAppButton() {
  const message = encodeURIComponent("Hi, I'd like to know more about Iron Forge Gym!");
  const whatsappUrl = `https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-24 right-6 lg:bottom-10 lg:right-10 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
        Chat with us
      </span>
    </a>
  );
}
