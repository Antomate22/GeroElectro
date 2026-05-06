import { MessageSquare, Instagram } from 'lucide-react';

export default function CtaWhatsapp() {
  return (
    <section className="py-14 px-4 text-center animate-fade-in-up" style={{ background: '#FFD600' }}>
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-5xl font-black uppercase mb-4"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#003DA5' }}
        >
          ¿Encontraste lo que buscás?
        </h2>
        <p className="text-lg text-gray-700 mb-8">
          Escribinos por WhatsApp y te respondemos al instante.<br />
          Lunes a sábado de 9:00 a 18:00 hs.
        </p>
        <a
          href="https://wa.me/5491159756784?text=Hola%20Gero%20Electro!%20Quiero%20consultar%20por%20un%20electrodom%C3%A9stico"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-black text-white text-lg shadow-lg"
          style={{ background: '#25D366' }}
        >
          <MessageSquare className="w-5 h-5" />
          Escribir por WhatsApp ahora
        </a>
        <p className="mt-4 text-gray-600 text-sm">
          También encontranos en Instagram:{' '}
          <a
            href="https://instagram.com/gero_electro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold underline"
            style={{ color: '#003DA5' }}
          >
            <Instagram className="w-4 h-4" />
            @gero_electro
          </a>
        </p>
      </div>
    </section>
  );
}
