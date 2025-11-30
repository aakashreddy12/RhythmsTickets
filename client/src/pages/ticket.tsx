import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { TicketDisplay } from "@/components/ticket-display";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Home, Ticket as TicketIcon } from "lucide-react";
import type { Booking, Show, Seat } from "@shared/schema";

const demoShows: Record<string, Show> = {
  "1": {
    id: "1",
    name: "Show 1 - Morning",
    date: "December 15, 2024",
    time: "10:00 AM",
    price: 150,
    totalSeats: 100,
    availableSeats: 42,
    venue: "GRIET Auditorium",
    description: "Opening ceremony + Short films screening",
  },
  "2": {
    id: "2",
    name: "Show 2 - Afternoon",
    date: "December 15, 2024",
    time: "2:00 PM",
    price: 150,
    totalSeats: 100,
    availableSeats: 65,
    venue: "GRIET Auditorium",
    description: "Short films screening + Guest interactions",
  },
  "3": {
    id: "3",
    name: "Show 3 - Evening",
    date: "December 15, 2024",
    time: "6:00 PM",
    price: 200,
    totalSeats: 100,
    availableSeats: 23,
    venue: "GRIET Auditorium",
    description: "Finals + Award ceremony",
  },
};

export default function TicketPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (bookingId) {
      const storedBooking = localStorage.getItem(`booking_${bookingId}`);
      if (storedBooking) {
        setBooking(JSON.parse(storedBooking));
      }
      setIsLoading(false);
    }
  }, [bookingId]);

  const show = booking?.showId ? demoShows[booking.showId] : null;

  const seats: Seat[] = useMemo(() => {
    if (!booking) return [];
    return booking.seats.map((seatId) => {
      const parts = seatId.split("-");
      const seatPart = parts[parts.length - 1];
      const row = seatPart.charAt(0);
      const number = parseInt(seatPart.slice(1), 10);
      return {
        id: seatId,
        showId: booking.showId,
        row,
        number,
        status: "booked" as const,
        price: show?.price || 150,
      };
    });
  }, [booking, show]);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20" data-testid="page-ticket-loading">
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-4">
              <Skeleton className="h-16 w-16 rounded-full mx-auto bg-primary/10" />
              <Skeleton className="h-10 w-64 mx-auto bg-primary/10" />
              <Skeleton className="h-6 w-48 mx-auto bg-primary/10" />
            </div>
            <Card className="border-primary/20 bg-card/50">
              <CardContent className="p-8">
                <Skeleton className="h-64 w-full bg-primary/10" />
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  if (!booking || !show) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center" data-testid="page-ticket-error">
        <Card className="border-primary/20 bg-card/50 max-w-md">
          <CardContent className="p-8 text-center">
            <TicketIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-cinematic text-xl text-foreground mb-2">Ticket Not Found</h2>
            <p className="text-muted-foreground mb-6">
              We couldn't find the booking you're looking for. It may have expired or the link is incorrect.
            </p>
            <Link href="/">
              <Button className="bg-gold-gradient text-primary-foreground">
                <Home className="mr-2 h-4 w-4" />
                Go to Homepage
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" data-testid="page-ticket">
      <div className="spotlight-hero">
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <TicketDisplay booking={booking} show={show} seats={seats} />

            <div className="mt-8 text-center">
              <Link href="/">
                <Button variant="outline" className="border-primary/50 text-primary" data-testid="button-back-home">
                  <Home className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
