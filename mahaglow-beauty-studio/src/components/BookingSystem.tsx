/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  X, 
  ChevronRight, 
  Bookmark, 
  Plus, 
  Trash2, 
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { SERVICES, TEAM } from '../data';
import { Service, TeamMember, Appointment } from '../types';
import StylistAvatar from './StylistAvatar';

interface BookingSystemProps {
  selectedService: Service | null;
  selectedStylist: TeamMember | null;
  onClose: () => void;
}

export default function BookingSystem({ selectedService, selectedStylist, onClose }: BookingSystemProps) {
  // Booking Wizard Steps:
  // 1. Service Selection
  // 2. Therapist/Stylist Selection
  // 3. Date & Time Selection
  // 4. Contact Details & Review
  // 5. Success Confirmation
  const [step, setStep] = useState<number>(1);
  
  // State variables for selections
  const [chosenService, setChosenService] = useState<Service | null>(selectedService);
  const [chosenStylist, setChosenStylist] = useState<TeamMember | null>(selectedStylist);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  
  // Contact details
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerNotes, setCustomerNotes] = useState<string>('');
  
  // Confirmed booking item
  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);

  // Sync incoming props from main layout triggers
  useEffect(() => {
    if (selectedService) {
      setChosenService(selectedService);
      setStep(2); // Jump to stylist selector if service is already selected
    }
  }, [selectedService]);

  useEffect(() => {
    if (selectedStylist) {
      setChosenStylist(selectedStylist);
      if (chosenService) {
        setStep(3); // Jump to date/time if both are selected
      } else {
        setStep(1); // Choose service first
      }
    }
  }, [selectedStylist]);

  // Generate the next 10 days dynamically, starting from Friday, June 26, 2026
  const getUpcomingDays = () => {
    const days = [];
    const baseDate = new Date('2026-06-26T00:00:00');
    const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 10; i++) {
      const current = new Date(baseDate);
      current.setDate(baseDate.getDate() + i);
      days.push({
        dayOfWeek: weekdayNames[current.getDay()],
        dayOfMonth: current.getDate(),
        month: monthNames[current.getMonth()],
        fullString: `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, '0')}-${String(current.getDate()).padStart(2, '0')}`,
        displayString: `${weekdayNames[current.getDay()]}, ${monthNames[current.getMonth()]} ${current.getDate()}`
      });
    }
    return days;
  };

  const upcomingDays = getUpcomingDays();

  // Standard luxurious time slots
  const timeSlots = [
    { label: 'Morning Treatments', hours: ['09:00 AM', '10:15 AM', '11:30 AM'] },
    { label: 'Afternoon Rituals', hours: ['01:00 PM', '02:15 PM', '03:30 PM', '04:45 PM', '06:00 PM'] }
  ];

  // Auto-set the first date for ease
  useEffect(() => {
    if (!selectedDate && upcomingDays.length > 0) {
      setSelectedDate(upcomingDays[0].fullString);
    }
  }, []);

  // Reset booking wizard
  const handleReset = () => {
    setChosenService(null);
    setChosenStylist(null);
    setSelectedTimeSlot('');
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
    setCustomerNotes('');
    setStep(1);
    setConfirmedBooking(null);
  };

  // Process and save appointment
  const handleFinalConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosenService || !chosenStylist || !selectedDate || !selectedTimeSlot) return;

    const refNo = `MGB-${Math.floor(100000 + Math.random() * 900000)}`;
    const appointment: Appointment = {
      id: refNo,
      serviceId: chosenService.id,
      serviceName: chosenService.name,
      price: chosenService.price,
      stylistId: chosenStylist.id,
      stylistName: chosenStylist.name,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      customerName,
      customerEmail,
      customerPhone,
      notes: customerNotes,
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    const existing = localStorage.getItem('mahaglow_appointments');
    const appointments = existing ? JSON.parse(existing) : [];
    appointments.push(appointment);
    localStorage.setItem('mahaglow_appointments', JSON.stringify(appointments));

    // Show success ticket
    setConfirmedBooking(appointment);
    setStep(5);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-dark/70 backdrop-blur-md flex items-center justify-center p-4" id="booking-modal">
      
      {/* Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="bg-white w-full max-w-4xl rounded-2xl shadow-ambient-lg overflow-hidden flex flex-col md:flex-row relative border border-accent/20"
        id="booking-card"
      >
        
        {/* Left column - Selection Summary / Receipt */}
        <div className="w-full md:w-80 bg-light p-6 md:p-8 border-b md:border-b-0 md:border-r border-accent/20 flex flex-col justify-between" id="booking-left-summary">
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Wellness Concierge</span>
                <h3 className="font-serif text-lg font-bold text-dark">Your Treatment</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-accent/20 text-secondary md:hidden cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Receipt Summary Details */}
            <div className="space-y-5 pt-4 border-t border-accent/15 text-left">
              {/* Service selected summary */}
              {chosenService ? (
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-accent/40 flex justify-center items-center text-primary shrink-0 mt-0.5">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-secondary uppercase tracking-wider block">Service</span>
                    <span className="text-xs font-semibold text-dark block leading-snug">{chosenService.name}</span>
                    <span className="text-[10px] text-primary font-bold block mt-0.5">${chosenService.price} &bull; {chosenService.durationMin} Mins</span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-secondary italic font-light">No service selected yet</div>
              )}

              {/* Therapist selected summary */}
              {chosenStylist ? (
                <div className="flex gap-3 items-start">
                  <div className="shrink-0 mt-0.5">
                    <StylistAvatar avatarId={memberAvatarName(chosenStylist.id)} className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-secondary uppercase tracking-wider block">Artisan</span>
                    <span className="text-xs font-semibold text-dark block">{chosenStylist.name}</span>
                    <span className="text-[10px] text-secondary block">{chosenStylist.role}</span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-secondary italic font-light">No stylist selected yet</div>
              )}

              {/* Date & Time summary */}
              {selectedDate && selectedTimeSlot ? (
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-accent/40 flex justify-center items-center text-primary shrink-0 mt-0.5">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-secondary uppercase tracking-wider block">Reservation Slot</span>
                    <span className="text-xs font-semibold text-dark block">
                      {upcomingDays.find(d => d.fullString === selectedDate)?.displayString}
                    </span>
                    <span className="text-[10px] text-primary font-bold block mt-0.5">At {selectedTimeSlot}</span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-secondary italic font-light">No date/time selected yet</div>
              )}
            </div>
          </div>

          {/* Pricing Totals */}
          {chosenService && (
            <div className="pt-6 border-t border-accent/20 mt-8 space-y-3">
              <div className="flex justify-between items-center text-xs text-secondary">
                <span>Treatment Subtotal:</span>
                <span>${chosenService.price}.00</span>
              </div>
              <div className="flex justify-between items-center text-xs text-secondary">
                <span>Sanctuary Tax & Amenities:</span>
                <span className="text-primary italic font-serif">Included</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-accent/10">
                <span className="font-serif text-sm font-semibold text-dark">Total Due</span>
                <span className="font-serif text-2xl font-bold text-primary">${chosenService.price}.00</span>
              </div>
            </div>
          )}

          {/* Guarantee pill */}
          <div className="hidden md:flex items-center gap-2 text-[9px] text-secondary font-medium tracking-wide uppercase mt-6 bg-accent/20 p-2.5 rounded-xl border border-accent/20 justify-center">
            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Complimentary Tea & Spa Wash</span>
          </div>

        </div>

        {/* Right column - Steps Forms */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between" id="booking-right-wizard">
          
          {/* Close button for desktop absolute */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-light text-secondary transition-all hidden md:block cursor-pointer"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Step indicator header */}
          {step <= 4 && (
            <div className="flex items-center justify-between border-b border-accent/15 pb-4 mb-6">
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((s) => (
                  <div 
                    key={s} 
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      step >= s ? 'w-8 bg-primary' : 'w-3 bg-accent'
                    }`} 
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                Step {step} of 4
              </span>
            </div>
          )}

          {/* Step content panel with animation */}
          <div className="flex-1" id="wizard-content">
            <AnimatePresence mode="wait">
              {/* STEP 1: SERVICE SELECTOR */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                  key="step-1"
                >
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-dark">Select Your Ritual</h4>
                    <p className="text-xs text-secondary font-light">Choose your desired beauty or wellness service from our menu.</p>
                  </div>

                  <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1" id="wizard-services-list">
                    {SERVICES.map((serv) => (
                      <button
                        key={serv.id}
                        onClick={() => {
                          setChosenService(serv);
                          setStep(2);
                        }}
                        className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                          chosenService?.id === serv.id 
                            ? 'border-primary bg-accent/25 shadow-sm' 
                            : 'border-accent/15 hover:border-primary/20 hover:bg-light'
                        }`}
                      >
                        <div className="space-y-1">
                          <span className="text-[8px] font-bold uppercase tracking-wider text-primary-light block">{serv.category}</span>
                          <span className="text-xs font-semibold text-dark block group-hover:text-primary transition-colors">{serv.name}</span>
                          <span className="text-[10px] text-secondary font-light block">{serv.durationMin} Mins &bull; {serv.description.substring(0, 50)}...</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-serif text-sm font-bold text-primary">${serv.price}</span>
                          <ChevronRight className="w-4 h-4 text-secondary group-hover:text-primary transform group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: STYLIST/ARTISAN SELECTOR */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                  key="step-2"
                >
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-dark">Choose Your Specialist</h4>
                    <p className="text-xs text-secondary font-light">Our practitioners are certified masters of hair, nails, skin, and makeup.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[280px] overflow-y-auto pr-1" id="wizard-stylists-grid">
                    {TEAM.map((therapist) => (
                      <button
                        key={therapist.id}
                        onClick={() => {
                          setChosenStylist(therapist);
                          setStep(3);
                        }}
                        className={`text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-3 group cursor-pointer ${
                          chosenStylist?.id === therapist.id
                            ? 'border-primary bg-accent/25 shadow-sm'
                            : 'border-accent/15 hover:border-primary/20 hover:bg-light'
                        }`}
                      >
                        <StylistAvatar avatarId={memberAvatarName(therapist.id)} className="w-12 h-12" />
                        <div className="space-y-0.5">
                          <span className="text-xs font-semibold text-dark block group-hover:text-primary transition-colors">{therapist.name}</span>
                          <span className="text-[9px] uppercase font-bold text-primary tracking-wider block">{therapist.role}</span>
                          <span className="text-[10px] text-secondary font-light block line-clamp-1">{therapist.specialties[0]}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: DATE & TIME SELECTOR */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                  key="step-3"
                >
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-dark">Reserve Date & Time</h4>
                    <p className="text-xs text-secondary font-light">Select your preferred sanctuary slot below.</p>
                  </div>

                  {/* Horizontal Date Picker */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block">Available Dates</span>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin" id="wizard-date-picker">
                      {upcomingDays.map((day) => {
                        const isSel = selectedDate === day.fullString;
                        return (
                          <button
                            key={day.fullString}
                            onClick={() => setSelectedDate(day.fullString)}
                            className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 shrink-0 min-w-[70px] text-center cursor-pointer ${
                              isSel 
                                ? 'border-primary bg-primary text-white shadow-ambient' 
                                : 'border-accent/15 hover:border-primary/30 hover:bg-light bg-white'
                            }`}
                          >
                            <span className={`text-[9px] uppercase font-bold tracking-wider ${isSel ? 'text-white/80' : 'text-secondary'}`}>
                              {day.dayOfWeek}
                            </span>
                            <span className="text-base font-bold font-serif my-0.5">{day.dayOfMonth}</span>
                            <span className={`text-[8px] uppercase tracking-widest ${isSel ? 'text-white/80' : 'text-secondary'}`}>
                              {day.month}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hours slots */}
                  <div className="space-y-3 pt-2">
                    {timeSlots.map((section, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block">{section.label}</span>
                        <div className="flex flex-wrap gap-2">
                          {section.hours.map((hour) => {
                            const isSel = selectedTimeSlot === hour;
                            return (
                              <button
                                key={hour}
                                onClick={() => setSelectedTimeSlot(hour)}
                                className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 border cursor-pointer ${
                                  isSel
                                    ? 'bg-dark border-dark text-white shadow-sm'
                                    : 'border-accent/15 text-secondary hover:border-primary/30 hover:bg-light bg-white'
                                }`}
                              >
                                {hour}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: CONTACT INFO & TERMS */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                  key="step-4"
                >
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-dark">Your Contact Details</h4>
                    <p className="text-xs text-secondary font-light">Provide details to securely deliver reservation receipts and reminders.</p>
                  </div>

                  <form onSubmit={handleFinalConfirm} className="space-y-3 text-left" id="booking-contact-form">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-secondary tracking-wider block">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="E.g., Charlotte Sterling"
                          className="w-full text-xs p-3 rounded-xl border border-accent/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-secondary tracking-wider block">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="E.g., +1 (555) 624-2456"
                          className="w-full text-xs p-3 rounded-xl border border-accent/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-secondary tracking-wider block">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="E.g., charlotte@domain.com"
                        className="w-full text-xs p-3 rounded-xl border border-accent/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-secondary tracking-wider block">Special Treatment Notes (Optional)</label>
                      <textarea
                        value={customerNotes}
                        onChange={(e) => setCustomerNotes(e.target.value)}
                        placeholder="Any product allergies, treatment requests, or concerns..."
                        rows={2}
                        className="w-full text-xs p-3 rounded-xl border border-accent/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                      />
                    </div>

                    <p className="text-[9px] text-secondary leading-snug font-light">
                      By booking, you agree to our 24-hour cancellation window. Cancellations within 24 hours of your visit may incur a 50% reservation hold fee.
                    </p>

                    {/* Hidden trigger to let form button submit */}
                    <button type="submit" id="hidden-submit" className="hidden" />
                  </form>
                </motion.div>
              )}

              {/* STEP 5: SUCCESS APPOINTMENT TICKET */}
              {step === 5 && confirmedBooking && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-4"
                  key="step-5"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex justify-center items-center text-emerald-600 mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-primary block">Reservation Confirmed</span>
                    <h3 className="font-serif text-2xl font-bold text-dark">Your Spa Sanctuary Awaits</h3>
                    <p className="text-xs text-secondary font-light max-w-sm mx-auto">
                      A customized email confirmation ticket has been dispatched to <span className="font-semibold text-dark">{confirmedBooking.customerEmail}</span>.
                    </p>
                  </div>

                  {/* Elegant printed ticket style container */}
                  <div className="border border-dashed border-accent/50 rounded-2xl bg-light p-5 text-left space-y-4 max-w-md mx-auto shadow-sm relative">
                    {/* Circle cuts in the card side */}
                    <div className="absolute top-1/2 -left-2 w-4 h-4 bg-white border-r border-accent/30 rounded-full transform -translate-y-1/2" />
                    <div className="absolute top-1/2 -right-2 w-4 h-4 bg-white border-l border-accent/30 rounded-full transform -translate-y-1/2" />

                    <div className="flex justify-between items-center pb-3 border-b border-accent/15">
                      <div className="flex items-center gap-1">
                        <Bookmark className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Beverly Hills Entry</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-primary">{confirmedBooking.id}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[8px] uppercase font-semibold text-secondary tracking-wider block">Glow Treatment</span>
                        <span className="font-bold text-dark">{confirmedBooking.serviceName}</span>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase font-semibold text-secondary tracking-wider block">Specialist</span>
                        <span className="font-bold text-dark">{confirmedBooking.stylistName}</span>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase font-semibold text-secondary tracking-wider block">Sanctuary Date</span>
                        <span className="font-bold text-dark">
                          {upcomingDays.find(d => d.fullString === confirmedBooking.date)?.displayString || confirmedBooking.date}
                        </span>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase font-semibold text-secondary tracking-wider block">Arrival hour</span>
                        <span className="font-bold text-dark">{confirmedBooking.timeSlot}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-accent/15 text-center">
                      <span className="text-[9px] text-secondary font-semibold uppercase tracking-wider block">What to expect during your sanctuary visit:</span>
                      <span className="text-[9px] text-primary block mt-0.5">Complimentary Lavender tea & bull; Rose-quartz mask cleansing included</span>
                    </div>
                  </div>

                  <div className="flex justify-center gap-4 pt-2">
                    <button
                      onClick={handleReset}
                      className="px-6 py-3 bg-light hover:bg-accent/20 text-secondary text-xs uppercase font-semibold tracking-wider rounded-full transition-all duration-300 cursor-pointer"
                    >
                      Book Another treatment
                    </button>
                    <button
                      onClick={onClose}
                      className="px-6 py-3 bg-dark hover:bg-primary text-white text-xs uppercase font-semibold tracking-wider rounded-full transition-all duration-300 cursor-pointer"
                    >
                      Close Sanctuary Portal
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Step action buttons footer */}
          {step <= 4 && (
            <div className="flex justify-between items-center pt-6 border-t border-accent/15 mt-6" id="wizard-navigation-footer">
              <button
                onClick={() => {
                  if (step > 1) setStep(step - 1);
                }}
                disabled={step === 1}
                className={`flex items-center gap-1 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  step === 1 
                    ? 'text-accent border border-accent/15 pointer-events-none' 
                    : 'text-secondary hover:bg-light hover:text-primary'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              {step < 4 ? (
                <button
                  onClick={() => {
                    if (step === 1 && !chosenService) return;
                    if (step === 2 && !chosenStylist) return;
                    if (step === 3 && (!selectedDate || !selectedTimeSlot)) return;
                    setStep(step + 1);
                  }}
                  disabled={
                    (step === 1 && !chosenService) ||
                    (step === 2 && !chosenStylist) ||
                    (step === 3 && (!selectedDate || !selectedTimeSlot))
                  }
                  className={`flex items-center gap-1 px-6 py-2.5 rounded-full text-xs uppercase font-semibold tracking-widest transition-all cursor-pointer ${
                    ((step === 1 && !chosenService) || (step === 2 && !chosenStylist) || (step === 3 && (!selectedDate || !selectedTimeSlot)))
                      ? 'bg-accent/50 text-secondary cursor-not-allowed'
                      : 'bg-dark hover:bg-primary text-white shadow-sm hover:shadow-ambient'
                  }`}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    const el = document.getElementById('hidden-submit');
                    if (el) el.click();
                  }}
                  disabled={!customerName || !customerEmail || !customerPhone}
                  className={`flex items-center gap-1.5 px-7 py-3 rounded-full text-xs uppercase font-semibold tracking-widest transition-all cursor-pointer ${
                    (!customerName || !customerEmail || !customerPhone)
                      ? 'bg-accent/50 text-secondary cursor-not-allowed'
                      : 'bg-primary text-white shadow-ambient hover:bg-dark hover:shadow-ambient-lg'
                  }`}
                >
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  <span>Confirm Reservation</span>
                </button>
              )}
            </div>
          )}

        </div>

      </motion.div>
    </div>
  );
}

// Quick helper to map team ID to string name
function memberAvatarName(id: string): string {
  if (id === 't1') return 'emma';
  if (id === 't2') return 'sophia';
  if (id === 't3') return 'solivia';
  if (id === 't4') return 'mia';
  return 'emma';
}
