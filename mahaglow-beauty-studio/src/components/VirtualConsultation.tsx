/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, RefreshCw, Check, Calendar, ArrowRight } from 'lucide-react';
import { CONSULTATION_QUIZ, SERVICES, TEAM } from '../data';
import { Service, TeamMember } from '../types';
import StylistAvatar from './StylistAvatar';

interface VirtualConsultationProps {
  onStartBookingWithSelection: (service: Service, stylist: TeamMember) => void;
}

export default function VirtualConsultation({ onStartBookingWithSelection }: VirtualConsultationProps) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const totalQuestions = CONSULTATION_QUIZ.length;
  const currentQuestion = CONSULTATION_QUIZ[currentQuestionIdx];

  const handleSelectOption = (value: string) => {
    const updatedAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(updatedAnswers);

    if (currentQuestionIdx < totalQuestions - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIdx(0);
    setQuizFinished(false);
  };

  // Logic to calculate recommendations based on user answers
  const computeRecommendation = () => {
    const objective = answers[1]; // 'skincare' | 'hair' | 'nails' | 'makeup'
    const skinType = answers[2]; // 'dry' | 'oily' | 'sensitive' | 'normal'
    const experienceType = answers[3]; // 'spa' | 'clinical' | 'express'

    // Determine recommended services
    let recommendedService: Service = SERVICES[0]; // Fallback
    
    // Find service matching objective category
    const matchingCategoryServices = SERVICES.filter(s => s.category === objective);
    if (matchingCategoryServices.length > 0) {
      // If skincare and clinical, recommend Hydrafacial
      if (objective === 'skincare' && experienceType === 'clinical') {
        recommendedService = SERVICES.find(s => s.id === 's2') || matchingCategoryServices[0];
      } else if (objective === 'skincare' && skinType === 'dry') {
        recommendedService = SERVICES.find(s => s.id === 's1') || matchingCategoryServices[0];
      } else {
        recommendedService = matchingCategoryServices[0];
      }
    }

    // Determine recommended stylist/therapist
    let recommendedStylist: TeamMember = TEAM[0]; // Fallback
    if (objective === 'hair') {
      recommendedStylist = TEAM.find(t => t.id === 't1') || TEAM[0];
    } else if (objective === 'skincare') {
      recommendedStylist = TEAM.find(t => t.id === 't2') || TEAM[1];
    } else if (objective === 'nails') {
      recommendedStylist = TEAM.find(t => t.id === 't3') || TEAM[2];
    } else if (objective === 'makeup') {
      recommendedStylist = TEAM.find(t => t.id === 't4') || TEAM[3];
    }

    // Custom treatment prescription description
    let prescriptionText = '';
    let productAdvice = '';

    if (objective === 'skincare') {
      prescriptionText = `Your profile shows a need for professional dermis renewal. We suggest focusing on restorative moisture barriers and deep cell plumping.`;
      productAdvice = `Squalane oils, Rosewater toner sprays, and Hyaluronic acid morning gels.`;
    } else if (objective === 'hair') {
      prescriptionText = `Your hair parameters recommend a structured hydration overhaul and signature framing cuts to breathe visual movement.`;
      productAdvice = `Silk amino acid shampoos, argan oil heat protectants, and deep botanical masks.`;
    } else if (objective === 'nails') {
      prescriptionText = `We recommend emphasizing deep keratin strengthening and protective organic Russian-style manicure layers.`;
      productAdvice = `Tea tree cuticle conditioning oils and hydrating jojoba hand treatments.`;
    } else {
      prescriptionText = `An impeccable soft-glam focus using breathable airbrush minerals, rose-gold highlighting, and custom individual mink-feel lashes.`;
      productAdvice = `Nourishing glow primers and non-comedogenic hydration locking mist.`;
    }

    return {
      service: recommendedService,
      stylist: recommendedStylist,
      prescriptionText,
      productAdvice,
      vibe: experienceType === 'spa' ? 'Holistic Aromatherapy & Peace' : experienceType === 'clinical' ? 'High-Tech Cellular Renewal' : 'Express Polish & Refined Speed'
    };
  };

  const recommendation = quizFinished ? computeRecommendation() : null;

  return (
    <section className="py-24 bg-gradient-to-b from-[#fdfbfc] to-[#f9f9f9] relative" id="consultation">
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs uppercase font-semibold tracking-[0.25em] text-primary block" id="consultation-eyebrow">
            Virtual Consultation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-dark" id="consultation-title">
            The Digital Aesthetician Portal
          </h2>
          <p className="text-sm text-secondary font-light" id="consultation-desc">
            Unlock your custom beauty and wellness prescription. Answer three elegant questions and our diagnostic system will formulate your perfect ritual and match you with our artisans.
          </p>
        </div>

        {/* Diagnostic card */}
        <div className="bg-white rounded-3xl border border-accent/20 shadow-ambient p-8 sm:p-12 relative overflow-hidden" id="consultation-box">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
          
          <AnimatePresence mode="wait">
            {!quizFinished ? (
              <motion.div
                key="quiz-question"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* Quiz Header Progress */}
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>Question {currentQuestionIdx + 1} of {totalQuestions}</span>
                  </span>
                  <div className="w-24 bg-accent/35 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-primary h-full transition-all duration-300" 
                      style={{ width: `${((currentQuestionIdx + 1) / totalQuestions) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark text-left leading-snug">
                  {currentQuestion.question}
                </h3>

                {/* Options List */}
                <div className="grid grid-cols-1 gap-3 text-left">
                  {currentQuestion.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(opt.value)}
                      className="w-full p-5 rounded-2xl border border-accent/15 hover:border-primary/30 hover:bg-light transition-all duration-300 group flex justify-between items-center text-left cursor-pointer"
                    >
                      <div className="space-y-1 pr-4">
                        <span className="text-xs sm:text-sm font-semibold text-dark group-hover:text-primary transition-colors">
                          {opt.text}
                        </span>
                        {opt.description && (
                          <span className="text-[11px] text-secondary font-light block leading-relaxed">
                            {opt.description}
                          </span>
                        )}
                      </div>
                      <div className="w-5 h-5 rounded-full border border-accent/40 group-hover:border-primary group-hover:bg-accent/15 transition-all flex justify-center items-center shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              // RESULTS SCREEN
              recommendation && (
                <motion.div
                  key="quiz-results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8 text-left"
                >
                  {/* Results Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-accent/15 pb-6">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-primary block">Your Digital Glow prescription</span>
                      <h3 className="font-serif text-2xl font-bold text-dark">Your Customized Wellness Recipe</h3>
                    </div>
                    <button
                      onClick={handleRestart}
                      className="flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary border border-accent/30 hover:bg-light px-4 py-2 rounded-full transition-all self-start cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-primary" />
                      <span>Retake Quiz</span>
                    </button>
                  </div>

                  {/* Recommendation Details Card */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    
                    {/* Prescription and Advice (Col spans 7) */}
                    <div className="md:col-span-7 space-y-6">
                      <div className="space-y-2">
                        <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block">Clinical Formulation</span>
                        <p className="text-xs sm:text-sm text-dark font-light leading-relaxed">
                          {recommendation.prescriptionText}
                        </p>
                      </div>

                      <div className="p-4 bg-accent/15 rounded-xl border border-accent/25 space-y-1">
                        <span className="text-[8px] uppercase font-bold tracking-widest text-primary block">Primary Atmosphere Vibe</span>
                        <span className="text-xs font-bold text-primary-light block">{recommendation.vibe}</span>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block">Homecare Apothecary Ritual</span>
                        <p className="text-xs text-secondary font-light">
                          Between salon visits, nourish your barrier with: <span className="font-medium text-dark italic">{recommendation.productAdvice}</span>
                        </p>
                      </div>
                    </div>

                    {/* Matching Service & Specialist Combo (Col spans 5) */}
                    <div className="md:col-span-5 bg-light p-6 rounded-2xl border border-accent/10 space-y-5">
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-widest text-center block pb-3 border-b border-accent/15">
                        Matched Treatment Combo
                      </span>

                      {/* Rec Service */}
                      <div className="space-y-2">
                        <span className="text-[8px] font-bold text-secondary uppercase tracking-wider block">Recommended Ritual</span>
                        <div className="space-y-0.5">
                          <span className="text-xs font-bold text-dark block leading-snug">{recommendation.service.name}</span>
                          <span className="text-[10px] text-primary font-semibold block">${recommendation.service.price} &bull; {recommendation.service.durationMin} Mins</span>
                        </div>
                      </div>

                      {/* Rec Artisan */}
                      <div className="space-y-2 pt-3 border-t border-accent/15">
                        <span className="text-[8px] font-bold text-secondary uppercase tracking-wider block">Assigned Artisan</span>
                        <div className="flex items-center gap-2.5">
                          <StylistAvatar avatarId={recommendation.stylist.avatar} className="w-10 h-10" />
                          <div>
                            <span className="text-xs font-bold text-dark block">{recommendation.stylist.name}</span>
                            <span className="text-[9px] text-secondary font-medium block">{recommendation.stylist.role}</span>
                          </div>
                        </div>
                      </div>

                      {/* Direct Booking CTA */}
                      <button
                        onClick={() => onStartBookingWithSelection(recommendation.service, recommendation.stylist)}
                        className="w-full mt-4 bg-primary hover:bg-dark text-white font-medium text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all duration-300 flex justify-center items-center gap-2 shadow-ambient cursor-pointer"
                      >
                        <span>Reserve Match Combo</span>
                        <Calendar className="w-4 h-4" />
                      </button>

                    </div>

                  </div>

                </motion.div>
              )
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
