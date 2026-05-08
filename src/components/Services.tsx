import { Star, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { COLORS } from '../constants';

const services = [
  {
    icon: ShieldCheck,
    title: 'Secure Payment',
    desc: 'Transparent pricing with no hidden fees and secure transaction methods.'
  },
  {
    icon: Clock,
    title: '24/7 Support',
    desc: 'Our roadside assistance and customer support are always ready for you.'
  },
  {
    icon: Star,
    title: 'Self Drive or Chauffeur',
    desc: 'Choose between the freedom of self-drive or the luxury of a professional.'
  },
  {
    icon: MapPin,
    title: 'Doorstep Delivery',
    desc: 'We deliver and pick up the vehicle right at your location.'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {services.map((s, i) => (
            <div key={i} className="flex flex-col gap-4">
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-2"
                style={{ backgroundColor: `${COLORS.accent}20` }}
              >
                <s.icon className="w-7 h-7" style={{ color: COLORS.accent }} />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900">{s.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
