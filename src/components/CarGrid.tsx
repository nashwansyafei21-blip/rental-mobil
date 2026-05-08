import { CARS_DATA, COLORS } from '../constants';
import CarCard from './CarCard';

export default function CarGrid() {
  return (
    <section id="fleet" className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] mb-3 block" style={{ color: COLORS.accent }}>
              Our Collections
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">
              Luxury vehicles at your <span className="italic text-slate-400">fingertips.</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-6 py-2 rounded-full border border-slate-200 text-sm font-medium hover:bg-white transition-colors">
              Filter By Model
            </button>
            <button 
              className="px-6 py-2 rounded-full text-sm font-medium text-white hover:shadow-lg transition-all"
              style={{ backgroundColor: COLORS.primary }}
            >
              See All Fleet
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CARS_DATA.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
