export const WHATSAPP_NUMBER = '918618813122';
export const WHATSAPP_DISPLAY = '+91 86188 13122';
export const CONTACT_EMAIL = 'agrimonkindia@gmail.com';
export const INSTAGRAM_URL = 'https://instagram.com/agrimonk.in';
export const YOUTUBE_URL = 'https://youtube.com/@agrimonkindia';

export function whatsappUrl(number, message) {
  const digits = number.replace(/\D/g, '');
  if (!digits) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${text}`;
}

export const CONSULTATION_URL = whatsappUrl(
  WHATSAPP_NUMBER,
  'Hi Agri Monk India, I would like to book a consultation.'
);
