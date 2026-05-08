/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import CarGrid from './components/CarGrid';
import { COLORS } from './constants';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-accent selection:text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <CarGrid />
      </main>

      {/* Basic Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-display font-bold mb-6">
                GRAND <span style={{ color: COLORS.accent }}>WHEELS</span>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Premium car rental service providing elite vehicles for those who demand excellence and luxury in every journey.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#fleet" className="hover:text-white transition-colors">Our Fleet</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Fleet Category</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Luxury Sedan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sports Car</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Premium SUV</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Electric Elite</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li>contact@grandwheels.com</li>
                <li>+1 (234) 567-890</li>
                <li>123 Luxury Ave, Beverly Hills, CA</li>
              </ul>
            </div>
          </div>
          
          <div className="h-px bg-white/10 w-full mb-8" />
          <div className="flex flex-col md:row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2024 GRAND WHEELS RENT. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

