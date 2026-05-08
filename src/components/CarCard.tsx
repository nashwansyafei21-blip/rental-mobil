import { motion } from 'motion/react';
import { Fuel, Shield, Users, ArrowUpRight } from 'lucide-react';
import { Car, COLORS } from '../constants';

interface CarCardProps {
  car: Car;
  index: number;
}

export default function CarCard({ car, index }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span 
            className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: COLORS.primary }}
          >
            {car.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900 mb-1">{car.name}</h3>
            <p className="text-slate-400 text-sm">per day rental</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-slate-900">${car.price}</span>
          </div>
        </div>

        {/* Features Divider */}
        <div className="h-px bg-slate-50 w-full mb-6" />

        <div className="grid grid-cols-3 gap-2 mb-6">
          <div className="flex flex-col items-center gap-1">
            <Fuel className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] text-slate-500 font-medium">{car.features.fuel}</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-slate-50">
            <Shield className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] text-slate-500 font-medium">{car.features.transmission}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Users className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] text-slate-500 font-medium">{car.features.seats} Seats</span>
          </div>
        </div>

        <button 
          className="w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300 border border-slate-100 group-hover:border-transparent"
        >
          Rent Now
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
