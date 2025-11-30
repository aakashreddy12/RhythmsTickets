import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found in environment variables');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

export interface Show {
  id: string;
  name: string;
  date: string;
  time: string;
  price: number;
  total_seats: number;
  available_seats: number;
  venue: string;
  description: string;
}

export interface Seat {
  id: string;
  show_id: string;
  row: string;
  number: number;
  status: 'available' | 'booked' | 'selected';
  price: number;
}

export interface Booking {
  id: string;
  show_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  seats: string[];
  total_amount: number;
  booking_date: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  qr_code: string;
}

const demoShows: Show[] = [
  {
    id: "1",
    name: "Show 1 - Morning",
    date: "December 15, 2024",
    time: "10:00 AM",
    price: 150,
    total_seats: 100,
    available_seats: 42,
    venue: "GRIET Auditorium",
    description: "Opening ceremony + Short films screening",
  },
  {
    id: "2",
    name: "Show 2 - Afternoon",
    date: "December 15, 2024",
    time: "2:00 PM",
    price: 150,
    total_seats: 100,
    available_seats: 65,
    venue: "GRIET Auditorium",
    description: "Short films screening + Guest interactions",
  },
  {
    id: "3",
    name: "Show 3 - Evening",
    date: "December 15, 2024",
    time: "6:00 PM",
    price: 200,
    total_seats: 100,
    available_seats: 23,
    venue: "GRIET Auditorium",
    description: "Finals + Award ceremony",
  },
];

function generateSeats(showId: string, price: number): Seat[] {
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
  const seatsPerRow = 10;
  const seats: Seat[] = [];
  
  const bookedSeats = new Set<string>();
  const bookedCount = Math.floor(Math.random() * 30) + 20;
  while (bookedSeats.size < bookedCount) {
    const row = rows[Math.floor(Math.random() * rows.length)];
    const num = Math.floor(Math.random() * seatsPerRow) + 1;
    bookedSeats.add(`${row}${num}`);
  }

  rows.forEach((row) => {
    for (let i = 1; i <= seatsPerRow; i++) {
      const seatKey = `${row}${i}`;
      seats.push({
        id: `${showId}-${row}${i}`,
        show_id: showId,
        row,
        number: i,
        status: bookedSeats.has(seatKey) ? "booked" : "available",
        price,
      });
    }
  });

  return seats;
}

const showSeatsCache = new Map<string, Seat[]>();

export async function getShows(): Promise<Show[]> {
  try {
    const { data, error } = await supabase
      .from('shows')
      .select('*')
      .order('time');
    
    if (error || !data || data.length === 0) {
      console.log('Using demo shows data');
      return demoShows;
    }
    
    return data.map(show => ({
      id: show.id,
      name: show.name,
      date: show.date,
      time: show.time,
      price: show.price,
      total_seats: show.total_seats,
      available_seats: show.available_seats,
      venue: show.venue,
      description: show.description,
    }));
  } catch (err) {
    console.log('Supabase error, using demo data:', err);
    return demoShows;
  }
}

export async function getShowById(id: string): Promise<Show | null> {
  try {
    const { data, error } = await supabase
      .from('shows')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error || !data) {
      const demoShow = demoShows.find(s => s.id === id);
      return demoShow || null;
    }
    
    return {
      id: data.id,
      name: data.name,
      date: data.date,
      time: data.time,
      price: data.price,
      total_seats: data.total_seats,
      available_seats: data.available_seats,
      venue: data.venue,
      description: data.description,
    };
  } catch (err) {
    const demoShow = demoShows.find(s => s.id === id);
    return demoShow || null;
  }
}

export async function getSeatsForShow(showId: string): Promise<Seat[]> {
  try {
    const { data, error } = await supabase
      .from('seats')
      .select('*')
      .eq('show_id', showId)
      .order('row')
      .order('number');
    
    if (error || !data || data.length === 0) {
      if (!showSeatsCache.has(showId)) {
        const show = demoShows.find(s => s.id === showId);
        if (show) {
          showSeatsCache.set(showId, generateSeats(showId, show.price));
        }
      }
      return showSeatsCache.get(showId) || [];
    }
    
    return data.map(seat => ({
      id: seat.id,
      show_id: seat.show_id,
      row: seat.row,
      number: seat.number,
      status: seat.status,
      price: seat.price,
    }));
  } catch (err) {
    if (!showSeatsCache.has(showId)) {
      const show = demoShows.find(s => s.id === showId);
      if (show) {
        showSeatsCache.set(showId, generateSeats(showId, show.price));
      }
    }
    return showSeatsCache.get(showId) || [];
  }
}

export async function createBooking(booking: Omit<Booking, 'id' | 'booking_date' | 'status' | 'qr_code'>): Promise<Booking> {
  const bookingId = `BK${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  
  const newBooking: Booking = {
    ...booking,
    id: bookingId,
    booking_date: new Date().toISOString(),
    status: 'confirmed',
    qr_code: `BOOKING:${bookingId}`,
  };

  try {
    const { data, error } = await supabase
      .from('bookings')
      .insert({
        id: newBooking.id,
        show_id: newBooking.show_id,
        customer_name: newBooking.customer_name,
        customer_email: newBooking.customer_email,
        customer_phone: newBooking.customer_phone,
        seats: newBooking.seats,
        total_amount: newBooking.total_amount,
        booking_date: newBooking.booking_date,
        status: newBooking.status,
        qr_code: newBooking.qr_code,
      })
      .select()
      .single();
    
    if (!error && data) {
      await supabase
        .from('seats')
        .update({ status: 'booked' })
        .in('id', booking.seats);
      
      return newBooking;
    }
  } catch (err) {
    console.log('Supabase booking error, using local storage:', err);
  }

  if (showSeatsCache.has(booking.show_id)) {
    const seats = showSeatsCache.get(booking.show_id)!;
    booking.seats.forEach(seatId => {
      const seat = seats.find(s => s.id === seatId);
      if (seat) {
        seat.status = 'booked';
      }
    });
  }

  return newBooking;
}

export async function getBookingById(id: string): Promise<Booking | null> {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error || !data) {
      return null;
    }
    
    return {
      id: data.id,
      show_id: data.show_id,
      customer_name: data.customer_name,
      customer_email: data.customer_email,
      customer_phone: data.customer_phone,
      seats: data.seats,
      total_amount: data.total_amount,
      booking_date: data.booking_date,
      status: data.status,
      qr_code: data.qr_code,
    };
  } catch (err) {
    return null;
  }
}
