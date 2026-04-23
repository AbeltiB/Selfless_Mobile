export type QueueCategory =
  | 'bank'
  | 'hospital'
  | 'government'
  | 'telecom'
  | 'immigration'
  | 'utility'
  | 'pharmacy'
  | 'restaurant'
  | 'other';

export interface Business {
  id: string;
  name: string;
  nameAm?: string; // Amharic name
  category: QueueCategory;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  logoUrl?: string;
  coverUrl?: string;
  rating: number;
  totalReviews: number;
  isVerified: boolean;
  openHours: string;
  isOpen: boolean;
  distanceMeters?: number;
}

export interface Queue {
  id: string;
  businessId: string;
  business: Business;
  name: string;
  nameAm?: string;
  currentServing: number;
  totalWaiting: number;
  avgWaitMinutes: number;
  maxCapacity: number;
  isActive: boolean;
  joinCutoffTime?: string;
  services?: string[];
}

export type TicketStatus =
  | 'waiting'
  | 'called'
  | 'serving'
  | 'completed'
  | 'skipped'
  | 'cancelled';

export interface Ticket {
  id: string;
  ticketNumber: string;
  queueId: string;
  queue: Queue;
  userId: string;
  position: number;
  estimatedWaitMinutes: number;
  status: TicketStatus;
  joinedAt: string;
  calledAt?: string;
  completedAt?: string;
  notifyAt?: number; // notify when X people ahead
}

export interface User {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  avatarUrl?: string;
  preferredLanguage: 'en' | 'am'; // English or Amharic
  activeTickets: Ticket[];
}