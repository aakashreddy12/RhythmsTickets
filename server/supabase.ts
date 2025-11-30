import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase credentials are required. Please set SUPABASE_URL and SUPABASE_ANON_KEY environment variables.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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

export async function getShows(): Promise<Show[]> {
  const { data, error } = await supabase
    .from('shows')
    .select('*')
    .order('time');
  
  if (error) {
    throw new Error(`Failed to fetch shows: ${error.message}`);
  }
  
  if (!data) {
    throw new Error('No shows data returned from Supabase');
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
}

export async function getShowById(id: string): Promise<Show> {
  const { data, error } = await supabase
    .from('shows')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) {
    throw new Error(`Failed to fetch show: ${error.message}`);
  }
  
  if (!data) {
    throw new Error(`Show with ID ${id} not found`);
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
}

export async function getSeatsForShow(showId: string): Promise<Seat[]> {
  const { data, error } = await supabase
    .from('seats')
    .select('*')
    .eq('show_id', showId)
    .order('row')
    .order('number');
  
  if (error) {
    throw new Error(`Failed to fetch seats: ${error.message}`);
  }
  
  if (!data) {
    throw new Error(`No seats found for show ${showId}`);
  }
  
  return data.map(seat => ({
    id: seat.id,
    show_id: seat.show_id,
    row: seat.row,
    number: seat.number,
    status: seat.status,
    price: seat.price,
  }));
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

  // Insert booking into database
  const { error: bookingError } = await supabase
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
    });
  
  if (bookingError) {
    throw new Error(`Failed to create booking: ${bookingError.message}`);
  }

  // Update seats to booked status
  const { error: seatError } = await supabase
    .from('seats')
    .update({ status: 'booked' })
    .in('id', booking.seats);

  if (seatError) {
    throw new Error(`Failed to update seat status: ${seatError.message}`);
  }

  // Update available seats count in shows table
  const { error: updateShowError } = await supabase.rpc('decrement_available_seats', {
    show_id: booking.show_id,
    decrement_by: booking.seats.length,
  }).catch(() => {
    // If RPC doesn't exist, manually update
    return supabase
      .from('shows')
      .update({
        available_seats: supabase.rpc('available_seats', { id: booking.show_id })
      })
      .eq('id', booking.show_id);
  });

  return newBooking;
}

export async function getBookingById(id: string): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) {
    throw new Error(`Failed to fetch booking: ${error.message}`);
  }
  
  if (!data) {
    throw new Error(`Booking with ID ${id} not found`);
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
}

export async function updateAvailableSeats(showId: string, seatsBooked: number): Promise<void> {
  const { error } = await supabase
    .from('shows')
    .update({ 
      available_seats: supabase.rpc('get_available_seats_count', { p_show_id: showId })
    })
    .eq('id', showId);

  if (error) {
    console.error('Warning: Could not update available seats:', error.message);
  }
}
