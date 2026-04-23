import { create } from 'zustand';
import { Ticket, Queue } from '../types';

interface QueueStore {
  activeTickets: Ticket[];
  recentQueues: Queue[];
  addTicket: (ticket: Ticket) => void;
  removeTicket: (ticketId: string) => void;
  updateTicket: (ticketId: string, updates: Partial<Ticket>) => void;
  addRecentQueue: (queue: Queue) => void;
}

export const useQueueStore = create<QueueStore>((set) => ({
  activeTickets: [],
  recentQueues: [],

  addTicket: (ticket) =>
    set((state) => ({
      activeTickets: [ticket, ...state.activeTickets],
    })),

  removeTicket: (ticketId) =>
    set((state) => ({
      activeTickets: state.activeTickets.filter((t) => t.id !== ticketId),
    })),

  updateTicket: (ticketId, updates) =>
    set((state) => ({
      activeTickets: state.activeTickets.map((t) =>
        t.id === ticketId ? { ...t, ...updates } : t
      ),
    })),

  addRecentQueue: (queue) =>
    set((state) => ({
      recentQueues: [
        queue,
        ...state.recentQueues.filter((q) => q.id !== queue.id),
      ].slice(0, 10),
    })),
}));