import { Instagram, MessageCircle, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-10 px-4 text-center animate-fade-in-up" style={{ background: '#001f6b', color: '#fff' }}>
      <h3
        className="text-3xl font-black uppercase mb-2"
        style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#FFD600' }}
      >
        GERO ELECTRO
      </h3>
      <p className="text-blue-200 text-sm mb-4">
        Electrodomésticos al mejor precio • Tortuguitas, Buenos Aires
      </p>
      <div className="flex justify-center gap-4 text-sm text-blue-300 mb-6">
        <a
          href="https://wa.me/5491159756784"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:text-white transition"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <a
          href="https://instagram.com/gero_electro"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:text-white transition"
        >
          <Instagram className="w-4 h-4" />
          Instagram
        </a>
        <a
          href="https://facebook.com/gero_electro"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:text-white transition"
        >
          <Facebook className="w-4 h-4" />
          Facebook
        </a>
      </div>
      <p className="text-blue-400 text-xs">
        <Mail className="inline w-3 h-3 mr-1" />
        contacto@geroelectro.com.ar &nbsp;|&nbsp; Lunes a sábado 9:00 – 18:00 hs &nbsp;|&nbsp; © {new Date().getFullYear()} Gero Electro
      </p>
    </footer>
  );
}
