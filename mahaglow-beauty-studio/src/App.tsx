/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Sparkles, 
  ArrowUp, 
  Ticket, 
  X, 
  Trash2,
  Check,
  ChevronRight
} from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Stylists from './components/Stylists';
import VirtualConsultation from './components/VirtualConsultation';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import BookingSystem from './components/BookingSystem';

import { Service, TeamMember, Appointment } from './types';
import { IMAGES } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<Service | null>(null);
  const [preselectedStylist, setPreselectedStylist] = useState<TeamMember | null>(null);
  
  // Active reservations state
  const [myBookings, setMyBookings] = useState<Appointment[]>([]);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll to update active section & show back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'stylists', 'consultation', 'reviews', 'gallery'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch local bookings cache
  const fetchBookings = () => {
    const stored = localStorage.getItem('mahaglow_appointments');
    if (stored) {
      try {
        setMyBookings(JSON.parse(stored));
      } catch (err) {
        console.error('Error parsing local appointments', err);
      }
    } else {
      setMyBookings([]);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [isBookingOpen]); // Refresh bookings list whenever booking modal opens/closes

  // Delete/Cancel an active reservation
  const handleCancelBooking = (id: string) => {
    if (window.confirm('Are you sure you would like to cancel this luxury sanctuary reservation?')) {
      const updated = myBookings.filter(b => b.id !== id);
      localStorage.setItem('mahaglow_appointments', JSON.stringify(updated));
      setMyBookings(updated);
    }
  };

  // Triggers from subcomponents
  const handleOpenBooking = () => {
    setPreselectedService(null);
    setPreselectedStylist(null);
    setIsBookingOpen(true);
  };

  const handleSelectService = (service: Service) => {
    setPreselectedService(service);
    setPreselectedStylist(null);
    setIsBookingOpen(true);
  };

  const handleSelectStylist = (stylist: TeamMember) => {
    setPreselectedService(null);
    setPreselectedStylist(stylist);
    setIsBookingOpen(true);
  };

  const handleSelectCombo = (service: Service, stylist: TeamMember) => {
    setPreselectedService(service);
    setPreselectedStylist(stylist);
    setIsBookingOpen(true);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-light text-dark selection:bg-accent selection:text-primary flex flex-col justify-between" id="app-container">
      
      {/* 1. Header Navigation */}
      <Header 
        onBookClick={handleOpenBooking} 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* 2. Hero Introduction */}
        <Hero 
          onBookClick={handleOpenBooking}
          onExploreClick={() => handleScrollToSection('services')}
          onAdvisorClick={() => handleScrollToSection('consultation')}
        />

        {/* 3. Services Catalog */}
        <Services onSelectServiceForBooking={handleSelectService} />

        {/* 4. Team profiles */}
        <Stylists onSelectStylistForBooking={handleSelectStylist} />

        {/* 5. Space Design Architecture Gallery */}
        <Gallery />

        {/* 6. AI Botanical Advisor Quiz */}
        <VirtualConsultation onStartBookingWithSelection={handleSelectCombo} />

        {/* 7. Reviews Testimonials */}
        <Reviews />

      </main>

      {/* 8. Elegant Footer */}
      <footer className="bg-dark text-white pt-20 pb-12 border-t border-accent/15" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10 text-left">
            
            {/* Column 1: Brand details (Col spans 4) */}
            <div className="md:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/25">
                  <img 
                    src={IMAGES.logo} 
                    alt="MahaGlow White Logo" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold tracking-tight text-white block leading-none">MahaGlow</h3>
                  <span className="text-[10px] uppercase font-semibold tracking-[0.2em] text-accent">Beauty Studio</span>
                </div>
              </div>
              <p className="text-xs text-white/70 font-light leading-relaxed max-w-sm">
                Combining high-end biological skincare, custom balayage artistry, and structured luxury wellness in a tactile spatial sanctuary. Located in the heart of Beverly Hills.
              </p>
              <div className="flex items-center gap-2 text-xs text-accent">
                <Sparkles className="w-4 h-4 animate-pulse text-primary-light" />
                <span className="font-semibold uppercase tracking-wider text-[10px]">Aura of Refinement &copy; 2026</span>
              </div>
            </div>

            {/* Column 2: Hours (Col spans 4) */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-serif text-base font-semibold text-white">Sanctuary Hours</h4>
              <ul className="space-y-3 text-xs text-white/70 font-light">
                <li className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span>Monday - Friday</span>
                  <span className="font-medium text-white">09:00 AM - 08:00 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span>Saturday</span>
                  <span className="font-medium text-white">09:00 AM - 07:00 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span>Sunday</span>
                  <span className="font-medium text-white">10:00 AM - 05:00 PM</span>
                </li>
                <li className="flex justify-between items-center font-medium text-accent">
                  <span>Aesthetic Advisory</span>
                  <span>Available 24/7 Digital</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Contacts (Col spans 4) */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-serif text-base font-semibold text-white">Connect & Visit</h4>
              <ul className="space-y-3 text-xs text-white/70 font-light">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>9400 Wilshire Blvd, Beverly Hills, CA 90212</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <a href="tel:+15556242456" className="hover:text-accent transition-colors">+1 (555) 624-2456</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <a href="mailto:sanctuary@mahaglow.com" className="hover:text-accent transition-colors">sanctuary@mahaglow.com</a>
                </li>
              </ul>
              {/* Micro reservation badge shortcut */}
              <button 
                onClick={handleOpenBooking}
                className="mt-4 inline-flex items-center gap-1.5 text-xs text-accent hover:text-white font-semibold uppercase tracking-widest border border-accent/30 hover:border-white px-5 py-2.5 rounded-full transition-all cursor-pointer"
              >
                <span>Initiate Booking Concierge</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-white/50 font-light">
            <p>Designed for the ultimate sensory reception. All product therapies are organic and cruelty-free.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
              <a href="#" className="hover:text-white transition-colors">Treatment Guidelines</a>
              <a href="#" className="hover:text-white transition-colors">Cancellations</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 9. Floating Sanctuary Reservation Pass Drawer (Reads local appointments) */}
      {myBookings.length > 0 && (
        <div className="fixed bottom-6 left-6 z-40">
          <button
            onClick={() => setIsMyBookingsOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-dark text-white px-5 py-3.5 rounded-full shadow-ambient-lg transition-all duration-300 transform hover:-translate-y-1 group border border-white/20 cursor-pointer"
            id="floating-bookings-badge"
          >
            <Ticket className="w-4 h-4 text-white animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              My Sanctuary Passes ({myBookings.length})
            </span>
          </button>
        </div>
      )}

      {/* Reservations Slide-over Drawer */}
      <AnimatePresence>
        {isMyBookingsOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden" id="bookings-drawer">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" onClick={() => setIsMyBookingsOpen(false)} />
            
            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="w-screen max-w-md bg-white shadow-ambient-lg flex flex-col justify-between"
              >
                {/* Drawer Header */}
                <div className="p-6 border-b border-accent/15 flex justify-between items-center bg-light">
                  <div className="flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-primary" />
                    <div>
                      <h3 className="font-serif text-lg font-bold text-dark leading-none">Your Sanctuary Passes</h3>
                      <span className="text-[9px] uppercase font-semibold text-secondary tracking-widest mt-1 block">Active Reservations</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsMyBookingsOpen(false)}
                    className="p-1.5 rounded-full hover:bg-accent/20 text-secondary cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer Body Scroll */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4" id="active-passes-list">
                  {myBookings.map((booking) => (
                    <div 
                      key={booking.id}
                      className="border border-accent/20 rounded-xl p-5 bg-white space-y-4 shadow-sm relative text-left"
                    >
                      <div className="flex justify-between items-center pb-2.5 border-b border-accent/10">
                        <span className="text-[10px] font-bold text-primary font-mono">{booking.id}</span>
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="text-secondary hover:text-red-600 transition-colors p-1"
                          title="Cancel Booking"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-[8px] uppercase font-bold text-secondary block">Treatment</span>
                          <span className="font-semibold text-dark">{booking.serviceName}</span>
                        </div>
                        <div>
                          <span className="text-[8px] uppercase font-bold text-secondary block">Artisan Specialist</span>
                          <span className="font-semibold text-dark">{booking.stylistName}</span>
                        </div>
                        <div className="pt-2">
                          <span className="text-[8px] uppercase font-bold text-secondary block">Date Slot</span>
                          <span className="font-semibold text-dark">{booking.date}</span>
                        </div>
                        <div className="pt-2">
                          <span className="text-[8px] uppercase font-bold text-secondary block">Hour Slot</span>
                          <span className="font-semibold text-dark">{booking.timeSlot}</span>
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-accent/10 flex justify-between items-center">
                        <span className="text-[10px] text-secondary font-light">Status: <span className="text-emerald-600 font-semibold uppercase tracking-wider text-[8px] ml-1 px-2 py-0.5 bg-emerald-50 rounded-full border border-emerald-100">Confirmed</span></span>
                        <span className="font-serif text-sm font-bold text-primary">${booking.price}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Drawer Footer */}
                <div className="p-6 bg-light border-t border-accent/15 space-y-3">
                  <div className="flex items-center gap-2.5 text-[10px] text-secondary font-light leading-relaxed">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Please arrive 10 minutes prior to your treatment. Valet parking is fully validated.</span>
                  </div>
                  <button
                    onClick={() => setIsMyBookingsOpen(false)}
                    className="w-full py-3.5 bg-dark hover:bg-primary text-white text-xs uppercase font-bold tracking-widest rounded-xl transition-all cursor-pointer"
                  >
                    Confirm & Return to Studio
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 10. Back to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 p-3 bg-dark hover:bg-primary text-white rounded-full shadow-ambient-lg transition-all hover:-translate-y-1 cursor-pointer"
            id="back-to-top-btn"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 11. Transactional Booking Suite Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingSystem 
            selectedService={preselectedService} 
            selectedStylist={preselectedStylist} 
            onClose={() => setIsBookingOpen(false)} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}
