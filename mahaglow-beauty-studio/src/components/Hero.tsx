/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Sparkles, MapPin, Clock, Award } from 'lucide-react';
import { IMAGES } from '../data';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
  onAdvisorClick: () => void;
}

export default function Hero({ onBookClick, onExploreClick, onAdvisorClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fff7f7] to-[#fcfcfc] py-12 lg:py-24" id="hero">
      {/* Background soft glowing lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/25 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text and Branding Column (Spans 7 columns on desktop) */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Elegant Logo badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/40 border border-primary/10 text-primary text-xs font-semibold uppercase tracking-widest mx-auto lg:mx-0"
              id="hero-badge"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
              <span>An Elevated Sanctuary of Beauty</span>
            </motion.div>

            {/* Immersive Typography */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-dark leading-[1.1] tracking-tight"
                id="hero-title"
              >
                Aura of <span className="text-primary italic font-serif">Refinement</span> & Absolute Glow
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-sans text-base sm:text-lg text-secondary max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
                id="hero-desc"
              >
                MahaGlow Beauty Studio blends advanced clinical skincare, expert hair artistry, and tailored beauty treatments with a calm, tactile sanctuary of luxury.
              </motion.p>
            </div>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              id="hero-cta-group"
            >
              <button
                onClick={onBookClick}
                className="px-8 py-4 bg-dark hover:bg-primary text-white font-medium text-xs sm:text-sm uppercase tracking-widest rounded-full transition-all duration-300 hover:shadow-ambient-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Reserve Your Experience</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={onAdvisorClick}
                className="px-8 py-4 bg-white hover:bg-accent/20 text-primary border border-primary/30 font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Consult Our AI Advisor</span>
              </button>
            </motion.div>

            {/* Subtle Salon Info Pills */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="grid grid-cols-3 gap-3 pt-6 border-t border-accent/20 max-w-md mx-auto lg:mx-0 text-left"
              id="hero-info-grid"
            >
              <div className="flex flex-col items-start p-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span>Beverly Hills</span>
                </div>
                <span className="text-[10px] text-secondary font-medium leading-none">9400 Wilshire Blvd</span>
              </div>
              <div className="flex flex-col items-start p-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span>Open Daily</span>
                </div>
                <span className="text-[10px] text-secondary font-medium leading-none">09:00 AM - 08:00 PM</span>
              </div>
              <div className="flex flex-col items-start p-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                  <Award className="w-3.5 h-3.5 text-primary" />
                  <span>Elite Team</span>
                </div>
                <span className="text-[10px] text-secondary font-medium leading-none">Couture Certified</span>
              </div>
            </motion.div>

          </div>

          {/* Right Image and Logo Overlay Column (Spans 5 columns) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* The beautiful classical Arch frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative w-full max-w-[360px] aspect-[9/16] rounded-t-[14rem] overflow-hidden border-[6px] border-white shadow-ambient-lg ring-1 ring-accent/30 bg-white"
              id="hero-arch-container"
            >
              <img 
                src={IMAGES.salon} 
                alt="MahaGlow Salon Sanctuary Interior" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Floating micro stats or label */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-ambient border border-accent/20 text-center">
                <span className="font-serif text-sm font-semibold tracking-wide text-primary block">
                  Our Sanctuary
                </span>
                <span className="text-[10px] font-medium text-secondary uppercase tracking-wider">
                  Designed for peace & absolute skin radiance
                </span>
              </div>
            </motion.div>

            {/* Mini floating card: The Brand Mark circle */}
            <motion.div
              initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              onClick={onExploreClick}
              className="absolute -top-8 -right-4 sm:-right-8 bg-white p-4 rounded-full border border-accent/40 shadow-ambient-lg cursor-pointer hover:rotate-12 transition-transform duration-500 w-28 h-28 flex flex-col justify-center items-center group"
              id="hero-floating-badge"
            >
              <img 
                src={IMAGES.logo} 
                alt="MahaGlow Double Circle Logo" 
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover mb-1"
              />
              <span className="text-[8px] font-bold text-primary uppercase tracking-widest text-center block group-hover:text-dark">
                Explore Menu
              </span>
            </motion.div>

            {/* Glowing dots decorative backdrop */}
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-tr from-primary/10 to-accent/20 rounded-full blur-xl -z-10" />

          </div>

        </div>
      </div>
    </section>
  );
}
