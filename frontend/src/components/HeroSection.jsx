import { ArrowRight, Bolt, MessageCircle } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[30vh] py-10 px-4 text-center overflow-hidden animate-fade-in-up"
      style={{ background: 'linear-gradient(135deg, #003DA5 0%, #001f6b 100%)' }}
    >
      {/* Decoración */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
        style={{ background: '#FFD600', transform: 'translate(30%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10"
        style={{ background: '#E3000F', transform: 'translate(-30%, 30%)' }}
      />

      <div className="relative max-w-3xl mx-auto">
        {/* Logo tipográfico */}
        <div className="mb-4">
          <span
            className="text-5xl sm:text-7xl font-black uppercase leading-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#FFD600' }}
          >
            GERO
          </span>
          <br />
          <span
            className="text-5xl sm:text-7xl font-black uppercase leading-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#FFFFFF' }}
          >
            ELECTRO
          </span>
        </div>

        <div
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-sm font-bold mb-5"
          style={{ background: '#E3000F', color: '#fff' }}
        >
          <Bolt className="w-4 h-4" />
          Electrodomésticos al mejor precio
        </div>

        <p className="text-white text-base sm:text-lg mb-6 opacity-90 max-w-3xl mx-auto">
          Frío, lavado, imagen, cocina y aire acondicionado · <strong>Tortuguitas, Buenos Aires.</strong>
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#ofertas"
            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full font-black text-sm uppercase"
            style={{ background: '#FFD600', color: '#003DA5' }}
          >
            Ver ofertas
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="https://wa.me/5491159756784?text=Hola%20Gero%20Electro!%20Quiero%20consultar%20por%20un%20producto"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full font-bold text-sm border-2 border-white text-white"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
