/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, Armchair, Eye, RefreshCw, Feather } from 'lucide-react';
import { IMAGES } from '../data';

export default function Gallery() {
  const highlights = [
    {
      icon: Eye,
      title: 'Backlit Halo Mirrors',
      desc: 'Each custom mirror features diffused warm LED halos engineered to simulate standard natural sunlight, providing the perfect canvas for colorists and skin diagnostic procedures.'
    },
    {
      icon: Armchair,
      title: 'Dusty-Pink Velvet seating',
      desc: 'Plush ergonomic custom-designed styling chairs featuring organic curves and solid brushed brass bases. Engineered for absolute comfort during extended sessions.'
    },
    {
      icon: Feather,
      title: 'Botanical Organic Serenity',
      desc: 'Infused with blooming white Phalaenopsis orchids in gold vessels, clean essential oil aromatics, and low acoustic soundscapes to promote instant parasympathetic calm.'
    },
    {
      icon: RefreshCw,
      title: 'Carrara Marble & Clean Air',
      desc: 'Glossy Italian carrara marble floors reflecting warm task lights, paired with medical-grade HEPA filters exchanging room air every 10 minutes for absolute wellness.'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#fffbfb] relative overflow-hidden" id="gallery">
      {/* Background radial soft light */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center" id="gallery-layout-grid">
          
          {/* Left Column: Architectural Highlights (Spans 6 columns) */}
          <div className="lg:col-span-6 space-y-8 text-leftOrder" id="gallery-info-col">
            <div className="space-y-4 text-left">
              <span className="text-xs uppercase font-semibold tracking-[0.25em] text-primary block">
                The Space Design
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-dark">
                An Impeccably Curated Interior Sanctuary
              </h2>
              <p className="text-sm text-secondary font-light leading-relaxed">
                MahaGlow is designed around the principles of spatial wellness. We believe that physical environment directly correlates with mental relaxation and cellular reception of therapies. Every finish, texture, and light wave is hand-selected.
              </p>
            </div>

            {/* Grid of Highlight details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="gallery-highlights-subgrid">
              {highlights.map((hl, idx) => {
                const Icon = hl.icon;
                return (
                  <div key={idx} className="space-y-2 text-left">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-accent/40 flex justify-center items-center text-primary shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-serif text-sm font-semibold text-dark">{hl.title}</h4>
                    </div>
                    <p className="text-[11px] text-secondary font-light leading-relaxed pl-1">
                      {hl.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Immersive Interior Image (Spans 6 columns) */}
          <div className="lg:col-span-6 relative flex justify-center" id="gallery-image-col">
            
            {/* Elegant luxury container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-[420px] aspect-[9/16] rounded-t-[16rem] rounded-b-2xl overflow-hidden border-[8px] border-white shadow-ambient-lg ring-1 ring-accent/40"
              id="gallery-interior-arch"
            >
              <img 
                src={IMAGES.salon} 
                alt="MahaGlow Elegant Salon Station Interior" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay styling indicator */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white text-left space-y-1">
                <span className="text-[8px] uppercase font-bold tracking-[0.25em] text-accent">Studio Architecture</span>
                <h3 className="font-serif text-lg font-bold">The Beverly Hills Stations</h3>
                <p className="text-[10px] text-white/80 font-light leading-snug">Designed in collaboration with award-winning boutique wellness architects.</p>
              </div>
            </motion.div>

            {/* Decorative organic floral circle floating in background */}
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-[#f8d8db]/25 rounded-full blur-2xl -z-10" />

          </div>

        </div>

      </div>
    </section>
  );
}
