import { motion } from 'motion/react';
import { Search, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { COLORS } from '../constants';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1603584173870-7f3ca9309efd?q=80&w=1920&auto=format&fit=crop")',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pt-20">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-secondary mb-4 block font-display text-sm tracking-[0.3em] uppercase" style={{ color: COLORS.accent }}>
              Premium Car Rental
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-6 leading-tight">
              GRAND <span style={{ color: COLORS.accent }}>WHEELS</span> <br /> RENT
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Experience the ultimate sophistication and comfort with our elite fleet of luxury vehicles. Your journey deserves the best.
            </p>
          </motion.div>

          {/* Search Box / Filter */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-4xl bg-white p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center gap-4"
          >
            <div className="flex-1 flex items-center gap-3 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-100 w-full">
              <Search className="text-gray-400 w-5 h-5 flex-shrink-0" />
              <input 
                type="text" 
                placeholder="Search your preferred car..." 
                className="bg-transparent border-none focus:ring-0 text-gray-800 w-full placeholder:text-gray-400 text-sm"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-100 w-full">
              <MapPin className="text-gray-400 w-5 h-5 flex-shrink-0" />
              <span className="text-gray-400 text-sm flex-1">Pickup Location</span>
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3 w-full">
              <Calendar className="text-gray-400 w-5 h-5 flex-shrink-0" />
              <span className="text-gray-400 text-sm flex-1">Date & Time</span>
            </div>
            <button 
              className="bg-primary px-8 py-4 rounded-xl text-white font-medium flex items-center gap-2 hover:opacity-90 transition-all w-full md:w-auto"
              style={{ backgroundColor: COLORS.primary }}
            >
              Search
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative vertical rail text */}
      <div className="absolute left-10 bottom-20 hidden lg:block overflow-hidden h-32">
        <span className="rail-text text-white/20 whitespace-nowrap" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          LUXURY · TRUSTED · COMFORT
        </span>
      </div>
    </section>
  );
}
