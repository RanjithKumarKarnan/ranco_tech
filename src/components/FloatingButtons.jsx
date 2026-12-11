import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '../data/site';

const FloatingButtons = () => (
  <a
    href={SITE.whatsappHref}
    target="_blank"
    rel="noopener noreferrer"
    title="Chat on WhatsApp"
    aria-label="Chat with RanCoTech on WhatsApp"
    className="fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-200 hover:scale-105 lg:right-8 lg:bottom-8"
  >
    <FaWhatsapp size={24} aria-hidden="true" />
  </a>
);

export default FloatingButtons;
