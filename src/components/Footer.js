import { Link } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';
import InstagramIcon from './icons/InstagramIcon';
import { footerServices } from '../data/footerServices';
import {
  CONSULTATION_URL,
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  YOUTUBE_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  whatsappUrl,
} from '../config/contact';
import WhatsAppButton from './WhatsAppButton';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Services', to: '/#services' },
  { label: 'Contact', to: '/#contact' },
  { label: 'Consultation', href: CONSULTATION_URL },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: INSTAGRAM_URL, icon: InstagramIcon },
  { label: 'YouTube', href: YOUTUBE_URL, icon: PlayCircle },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <img
            src="/assets/images/logo-mark.png"
            alt="Agri Monk India"
            className="h-9 w-auto mb-3"
          />
          <p className="text-xs text-gray-500 mb-3">Learn &middot; Implement &middot; Earn</p>
          <p className="text-gray-400 mb-4">
            Empowering farmers with knowledge and modern solutions for a better
            and sustainable future.
          </p>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/20"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                {link.href ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.to} className="text-gray-400 hover:text-white">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Our Services</h4>
          <ul className="space-y-2">
            {footerServices.map((service) => (
              <li key={service} className="text-gray-400">
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-gray-400 hover:text-white break-all"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <p>
            <a
              href={whatsappUrl(WHATSAPP_NUMBER)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </p>
          <p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              @agrimonk.in
            </a>
          </p>
          <p className="text-gray-400">Bengaluru, India</p>
        </div>
      </div>

      <p className="text-center text-accent mt-12 font-medium">We make agriculture cool.</p>
      <WhatsAppButton />
    </footer>
  );
}
