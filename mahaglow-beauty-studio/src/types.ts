/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'nails' | 'skincare' | 'makeup';
  price: number;
  durationMin: number;
  description: string;
  benefits: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  avatar: string; // Will reference our generated team image
  rating: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  serviceReceived: string;
}

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  price: number;
  stylistId: string;
  stylistName: string;
  date: string;
  timeSlot: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  createdAt: string;
}

export interface ConsultationQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    value: string;
    description?: string;
  }[];
}
