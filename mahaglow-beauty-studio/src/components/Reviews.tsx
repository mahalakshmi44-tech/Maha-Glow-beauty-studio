/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Shield, CheckCircle, Sparkles, Send } from 'lucide-react';
import { REVIEWS } from '../data';
import { Review } from '../types';

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState('');
  const [newService, setNewService] = useState('MahaGlow Signature Facial');
  const [showSubmitSuccess, setShowSubmitSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newText) return;

    const addedReview: Review = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      date: 'Today',
      text: newText,
      serviceReceived: newService
    };

    setReviewsList([addedReview, ...reviewsList]);
    setNewAuthor('');
    setNewText('');
    setShowSubmitSuccess(true);
    
    // Auto clear success notice
    setTimeout(() => {
      setShowSubmitSuccess(false);
    }, 4000);
  };

  return (
    <section className="py-24 bg-white relative" id="reviews">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-semibold tracking-[0.25em] text-primary block" id="reviews-eyebrow">
            Sanctuary Echoes
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-dark" id="reviews-title">
            Loved by Seekers of Elegance
          </h2>
          <p className="text-sm text-secondary font-light" id="reviews-desc">
            Read real feedback from guests who have experienced our Beverly Hills treatments. We are committed to meticulous detail and an outstanding sanctuary experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="reviews-grid-panel">
          
          {/* Reviews List (Col spans 7) */}
          <div className="lg:col-span-7 space-y-6" id="reviews-feed">
            <AnimatePresence mode="popLayout">
              {reviewsList.map((review) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  key={review.id}
                  className="bg-light rounded-2xl border border-accent/10 p-6 shadow-sm space-y-4 text-left"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif text-base font-bold text-dark">{review.author}</h4>
                      <span className="text-[10px] text-secondary font-light block">{review.date} &bull; Received <span className="font-semibold text-primary italic">{review.serviceReceived}</span></span>
                    </div>
                    {/* Star icons */}
                    <div className="flex gap-0.5 text-gold">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current text-gold' : 'text-accent/55'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-secondary leading-relaxed font-light">
                    "{review.text}"
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Review form (Col spans 5) */}
          <div className="lg:col-span-5" id="reviews-form-panel">
            <div className="bg-white rounded-2xl border border-accent/20 p-6 sm:p-8 shadow-ambient sticky top-28 space-y-6">
              
              <div className="space-y-1 text-left">
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Share Your Experience</span>
                </span>
                <h3 className="font-serif text-xl font-bold text-dark">Leave a Testimonial</h3>
                <p className="text-xs text-secondary font-light">Your feedback helps us continuously elevate our botanical and artistry standards.</p>
              </div>

              {/* Success note */}
              <AnimatePresence>
                {showSubmitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-2.5 text-emerald-800 text-xs text-left"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold block">Thank you so much!</span>
                      <span>Your gorgeous testimonial has been shared below.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmitReview} className="space-y-4 text-left" id="add-review-form">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-secondary tracking-wider block">Your Name</label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="E.g., Victoria Sterling"
                    className="w-full text-xs p-3 rounded-xl border border-accent/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-secondary tracking-wider block">Treatment</label>
                    <select
                      value={newService}
                      onChange={(e) => setNewService(e.target.value)}
                      className="w-full text-xs p-3 rounded-xl border border-accent/30 bg-white focus:border-primary outline-none transition-all"
                    >
                      <option>Precision Cut & Sculpt</option>
                      <option>Maha Signature Balayage</option>
                      <option>MahaGlow Signature Facial</option>
                      <option>Ultimate HydraFacial MD</option>
                      <option>Signature Gel Manicure</option>
                      <option>Rose Gold Luxury Pedicure</option>
                      <option>Red-Carpet Soft Glam</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-secondary tracking-wider block">Rating Star</label>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(Number(e.target.value))}
                      className="w-full text-xs p-3 rounded-xl border border-accent/30 bg-white focus:border-primary outline-none transition-all text-gold font-bold"
                    >
                      <option value="5">&#9733;&#9733;&#9733;&#9733;&#9733; (5)</option>
                      <option value="4">&#9733;&#9733;&#9733;&#9733;&#9734; (4)</option>
                      <option value="3">&#9733;&#9733;&#9733;&#9734;&#9734; (3)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-secondary tracking-wider block">Your Echo</label>
                  <textarea
                    required
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Describe your botanical, color, or facial treatment experience..."
                    rows={3}
                    className="w-full text-xs p-3 rounded-xl border border-accent/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-dark hover:bg-primary text-white text-xs uppercase font-semibold tracking-widest rounded-xl transition-all duration-300 flex justify-center items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Testimonial</span>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
