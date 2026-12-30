import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, whatsappUrl } from '../config/contact';

export default function WhatsAppButton({ number = WHATSAPP_NUMBER }) {
  const url = whatsappUrl(number);
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle size={28} />
    </a>
  );
}
