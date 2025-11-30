import { z } from "zod";

export interface Show {
  id: string;
  name: string;
  date: string;
  time: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
  venue: string;
  description: string;
}

export interface Seat {
  id: string;
  showId: string;
  row: string;
  number: number;
  status: 'available' | 'booked' | 'selected';
  price: number;
}

export interface Booking {
  id: string;
  showId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  seats: string[];
  totalAmount: number;
  bookingDate: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  qrCode: string;
}

export const customerDetailsSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
});

export type CustomerDetails = z.infer<typeof customerDetailsSchema>;

export const insertBookingSchema = z.object({
  showId: z.string(),
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(10),
  seats: z.array(z.string()).min(1, "Please select at least one seat"),
  totalAmount: z.number().positive(),
});

export type InsertBooking = z.infer<typeof insertBookingSchema>;
