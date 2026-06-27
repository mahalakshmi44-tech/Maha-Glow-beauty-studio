/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles, Smile, Palette, Clock, DollarSign, Check, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onSelectServiceForBooking: (service: Service) => void;
}

type CategoryType = 'all' | 'hair' | 'skincare' | 'nails' | 'makeup';

export default function Services({ onSelectServiceForBooking }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');

  const categories = [
    { id: 'all', label: 'All Rituals', icon: Sparkles },
    { id: 'hair', label: 'Hair Artistry', icon: Scissors },
    { id: 'skincare', label: 'Skincare Wellness', icon: Smile },
    { id: 'nails', label: 'Nail Curation', icon: Sparkles },
    { id: 'makeup', label: 'Makeup Design', icon: Palette },
  ];

  const filteredServices = activeCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section className="py-24 bg-white relative" id="services">
      {/* Subtle top divider lines to resemble luxury branding */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow and Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-semibold tracking-[0.25em] text-primary block" id="services-eyebrow">
            The Treatment Menu
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-dark" id="services-title">
            Curated Services for Holistic Glow
          </h2>
          <p className="text-sm text-secondary font-light" id="services-desc">
            Each treatment is designed as a deep sensory ritual. We combine premium clean products with meticulous care to deliver immediate, long-lasting wellness and confidence.
          </p>
        </div>

        {/* Category Pills/Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12" id="category-pills">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as CategoryType)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? 'bg-primary text-white shadow-ambient border-primary border'
                    : 'bg-light hover:bg-accent/20 text-secondary border border-accent/20'
                }`}
                id={`cat-pill-${cat.id}`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-primary'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Services Grid with AnimatePresence */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="services-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={service.id}
                className="bg-white rounded-2xl border border-accent/15 p-8 shadow-ambient hover:shadow-ambient-lg transition-all duration-300 flex flex-col justify-between relative group hover:border-primary/20 overflow-hidden"
                id={`service-card-${service.id}`}
              >
                {/* Decorative golden corner border */}
                <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none border-t-[1.5px] border-r-[1.5px] border-accent/0 group-hover:border-primary/20 transition-all duration-300 rounded-tr-2xl" />
                
                <div className="space-y-6">
                  {/* Category Pill and Pricing */}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary bg-accent/30 px-3 py-1.5 rounded-full">
                      {service.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-secondary" />
                      <span className="text-xs font-semibold text-secondary">{service.durationMin} Min</span>
                    </div>
                  </div>

                  {/* Service Title */}
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-dark group-hover:text-primary transition-colors duration-300">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-secondary font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Highlights/Benefits */}
                  <div className="space-y-2.5 pt-4 border-t border-accent/10">
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">
                      Ritual Includes:
                    </span>
                    <ul className="space-y-1.5">
                      {service.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-secondary font-light">
                          <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action footer */}
                <div className="mt-8 pt-4 border-t border-accent/10 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-semibold text-secondary uppercase tracking-wider">Investment</span>
                    <span className="font-serif text-2xl font-bold text-primary">${service.price}</span>
                  </div>
                  
                  <button
                    onClick={() => onSelectServiceForBooking(service)}
                    className="flex items-center gap-1.5 px-5 py-3 rounded-full bg-dark hover:bg-primary text-white text-xs uppercase font-medium tracking-wider transition-all duration-300 group-hover:translate-x-1 cursor-pointer"
                    id={`book-service-btn-${service.id}`}
                  >
                    <span>Reserve</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Consultation Callout */}
        <div className="mt-16 bg-[#fff8f8] border border-accent/30 rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden max-w-4xl mx-auto" id="services-advisor-callout">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
          <div className="relative z-10 max-w-lg mx-auto space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary block">Not sure what your skin or hair needs?</span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-dark">Meet Maha, Our Virtual Aesthetician</h3>
            <p className="text-xs sm:text-sm text-secondary font-light">
              Answer 3 brief questions about your wellness objectives, skin profiles, and preferences to receive a personalized digital prescription and matching specialist matches instantly.
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('consultation');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="mt-4 inline-flex items-center gap-2 bg-primary hover:bg-dark text-white font-medium text-xs uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300 shadow-sm cursor-pointer"
            >
              <span>Begin Beauty Quiz</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
