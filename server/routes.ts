import type { Express } from "express";
import { createServer, type Server } from "http";
import { 
  getShows, 
  getShowById, 
  getSeatsForShow, 
  createBooking,
  getBookingById 
} from "./supabase";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/shows", async (req, res) => {
    try {
      const shows = await getShows();
      const formattedShows = shows.map(show => ({
        id: show.id,
        name: show.name,
        date: show.date,
        time: show.time,
        price: show.price,
        totalSeats: show.total_seats,
        availableSeats: show.available_seats,
        venue: show.venue,
        description: show.description,
      }));
      res.json(formattedShows);
    } catch (error) {
      console.error("Error fetching shows:", error);
      res.status(500).json({ error: "Failed to fetch shows" });
    }
  });

  app.get("/api/shows/:id", async (req, res) => {
    try {
      const show = await getShowById(req.params.id);
      if (!show) {
        return res.status(404).json({ error: "Show not found" });
      }
      res.json({
        id: show.id,
        name: show.name,
        date: show.date,
        time: show.time,
        price: show.price,
        totalSeats: show.total_seats,
        availableSeats: show.available_seats,
        venue: show.venue,
        description: show.description,
      });
    } catch (error) {
      console.error("Error fetching show:", error);
      res.status(500).json({ error: "Failed to fetch show" });
    }
  });

  app.get("/api/shows/:id/seats", async (req, res) => {
    try {
      const seats = await getSeatsForShow(req.params.id);
      const formattedSeats = seats.map(seat => ({
        id: seat.id,
        showId: seat.show_id,
        row: seat.row,
        number: seat.number,
        status: seat.status,
        price: seat.price,
      }));
      res.json(formattedSeats);
    } catch (error) {
      console.error("Error fetching seats:", error);
      res.status(500).json({ error: "Failed to fetch seats" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const { showId, customerName, customerEmail, customerPhone, seats, totalAmount } = req.body;

      if (!showId || !customerName || !customerEmail || !customerPhone || !seats || !totalAmount) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      if (!Array.isArray(seats) || seats.length === 0) {
        return res.status(400).json({ error: "At least one seat must be selected" });
      }

      const booking = await createBooking({
        show_id: showId,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        seats,
        total_amount: totalAmount,
      });

      res.status(201).json({
        id: booking.id,
        showId: booking.show_id,
        customerName: booking.customer_name,
        customerEmail: booking.customer_email,
        customerPhone: booking.customer_phone,
        seats: booking.seats,
        totalAmount: booking.total_amount,
        bookingDate: booking.booking_date,
        status: booking.status,
        qrCode: booking.qr_code,
      });
    } catch (error) {
      console.error("Error creating booking:", error);
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await getBookingById(req.params.id);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json({
        id: booking.id,
        showId: booking.show_id,
        customerName: booking.customer_name,
        customerEmail: booking.customer_email,
        customerPhone: booking.customer_phone,
        seats: booking.seats,
        totalAmount: booking.total_amount,
        bookingDate: booking.booking_date,
        status: booking.status,
        qrCode: booking.qr_code,
      });
    } catch (error) {
      console.error("Error fetching booking:", error);
      res.status(500).json({ error: "Failed to fetch booking" });
    }
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  return httpServer;
}
