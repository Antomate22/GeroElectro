import { MessageCircle } from 'lucide-react';

export default function StickyWhatsapp() {
  return (
    <a
      href="https://wa.me/5491159756784?text=Hola%20Gero%20Electro!%20Quiero%20consultar%20por%20un%20producto"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-2xl font-bold text-white text-sm"
      style={{ background: '#25D366' }}
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">¡Consultanos!</span>
    </a>
  );
}
