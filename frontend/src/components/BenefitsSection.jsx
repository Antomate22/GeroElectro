import { CreditCard, Truck, Home, ShieldCheck, DollarSign, RefreshCw } from 'lucide-react';

const benefits = [
  {
    icon: <CreditCard className="w-6 h-6" />,
    title: 'Cuotas sin interés',
    desc: 'Hasta 12 cuotas sin interés con todas las tarjetas de crédito.',
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: 'Envío a domicilio',
    desc: 'Entregamos en Tortuguitas y alrededores. Consultá por tu zona.',
  },
  {
    icon: <Home className="w-6 h-6" />,
    title: 'Retiro en local',
    desc: 'Retirá en nuestro local de Tortuguitas, Buenos Aires.',
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Garantía oficial',
    desc: 'Todos nuestros productos tienen garantía oficial del fabricante.',
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: 'Efectivo y transferencia',
    desc: 'Mejor precio pagando en efectivo o por transferencia bancaria.',
  },
  {
    icon: <RefreshCw className="w-6 h-6" />,
    title: 'Stock siempre renovado',
    desc: 'Nuevas ofertas y modelos cada semana. ¡Seguinos en Instagram!',
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-14 px-4 animate-fade-in-up" style={{ background: '#003DA5' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="text-4xl font-black text-center text-white uppercase mb-2"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          ¿Por qué elegirnos?
        </h2>
        <p className="text-center text-blue-200 mb-10">Lo que nos hace diferentes</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b) => (
            <div key={b.title} className="bg-white/10 rounded-2xl p-5 text-white transition duration-300 ease-out hover:-translate-y-1 hover:bg-white/15">
              <div className="text-blue-100 mb-3">{b.icon}</div>
              <h3 className="font-bold text-lg mb-1">{b.title}</h3>
              <p className="text-blue-100 text-sm">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
