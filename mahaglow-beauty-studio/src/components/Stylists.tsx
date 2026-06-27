/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, Shield, Award, Sparkles, Heart } from 'lucide-react';
import { TEAM } from '../data';
import { TeamMember } from '../types';
import StylistAvatar from './StylistAvatar';

interface StylistsProps {
  onSelectStylistForBooking: (stylist: TeamMember) => void;
}

export default function Stylists({ onSelectStylistForBooking }: StylistsProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-[#fcfcfc] to-white relative" id="stylists">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#f8d8db]/15 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-semibold tracking-[0.25em] text-primary block" id="stylists-eyebrow">
            Masters of the Craft
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-dark" id="stylists-title">
            Our Elite Beauty Artisans
          </h2>
          <p className="text-sm text-secondary font-light" id="stylists-desc">
            We are a group of dedicated stylists, aestheticians, and educators trained in Paris, London, and New York. Guided by precision, care, and organic skin wellness.
          </p>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="stylists-grid">
          {TEAM.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl border border-accent/15 p-6 shadow-ambient hover:shadow-ambient-lg transition-all duration-300 flex flex-col justify-between items-center text-center group relative hover:border-primary/20"
              id={`stylist-card-${member.id}`}
            >
              <div className="space-y-6 flex flex-col items-center w-full">
                {/* Micro heart icon absolute */}
                <button className="absolute top-4 right-4 p-2 text-accent-dark hover:text-primary transition-colors duration-300 bg-light rounded-full hover:scale-110">
                  <Heart className="w-4 h-4 fill-current text-accent-dark/30 hover:text-primary" />
                </button>

                {/* Cropped circular avatar */}
                <StylistAvatar avatarId={member.avatar} className="w-32 h-32" />

                {/* Bio Details */}
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-1.5">
                    <h3 className="font-serif text-xl font-bold text-dark group-hover:text-primary transition-colors duration-300">
                      {member.name}
                    </h3>
                    <Shield className="w-3.5 h-3.5 text-primary" title="Certified Expert" />
                  </div>
                  
                  <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-secondary bg-accent/30 px-3 py-1 rounded-full block w-max mx-auto">
                    {member.role}
                  </span>

                  {/* Rating Stars */}
                  <div className="flex items-center justify-center gap-1 text-[#b38f4d]">
                    <Star className="w-3.5 h-3.5 fill-current text-gold" />
                    <span className="text-xs font-semibold">{member.rating.toFixed(1)}</span>
                    <span className="text-[10px] text-secondary font-light">(140+ reviews)</span>
                  </div>
                </div>

                <p className="text-xs text-secondary font-light leading-relaxed px-2">
                  {member.bio}
                </p>

                {/* Specialties chips */}
                <div className="w-full pt-4 border-t border-accent/10">
                  <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block mb-2">
                    Primary Mastery:
                  </span>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {member.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] text-primary-light font-medium bg-light border border-accent/20 px-2.5 py-1 rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectStylistForBooking(member)}
                className="mt-6 w-full bg-light group-hover:bg-primary text-secondary group-hover:text-white text-xs uppercase font-semibold tracking-wider py-3 rounded-full transition-all duration-300 hover:shadow-ambient flex justify-center items-center gap-1.5 cursor-pointer"
                id={`stylist-book-btn-${member.id}`}
              >
                <Sparkles className="w-3.5 h-3.5 text-primary group-hover:text-white transition-colors" />
                <span>Reserve with {member.name}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Banner - Quality statement */}
        <div className="mt-16 bg-white border border-accent/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6" id="stylists-guarantee">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-full bg-accent/30 flex justify-center items-center text-primary shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-semibold text-dark">The MahaGlow Standard</h4>
              <p className="text-xs text-secondary font-light">Every specialist undergoes continuous masterclass education with organic formulations, and advanced clean cosmetics.</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('services');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs uppercase font-bold tracking-widest text-primary hover:text-dark transition-colors shrink-0 cursor-pointer"
          >
            Browse Treatment Catalog &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}
