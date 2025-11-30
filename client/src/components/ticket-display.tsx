import { QRCodeSVG } from "qrcode.react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, MapPin, Download, Share2, CheckCircle2 } from "lucide-react";
import type { Booking, Show, Seat } from "@shared/schema";
import rhythmsLogo from "@assets/rhythms-logo_1764469320579.png";

interface TicketDisplayProps {
  booking: Booking;
  show: Show;
  seats: Seat[];
}

export function TicketDisplay({ booking, show, seats }: TicketDisplayProps) {
  const handleDownload = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `70MM Ticket - ${show.name}`,
          text: `My ticket for ${show.name} on ${show.date} at ${show.time}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-4 animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 mb-4">
          <CheckCircle2 className="h-8 w-8 text-green-500" />
        </div>
        <h1 className="font-cinematic text-3xl text-primary">Booking Confirmed!</h1>
        <p className="text-muted-foreground">
          Your tickets have been booked successfully. Show this ticket at the venue.
        </p>
      </div>

      <Card className="border-primary/30 bg-card/90 backdrop-blur-sm overflow-hidden gold-border-glow print:shadow-none" data-testid="card-ticket">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gold-gradient" />
        
        <CardContent className="p-0">
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <img src={rhythmsLogo} alt="Rhythms" className="h-12 w-12 object-contain" />
                <div>
                  <p className="font-cinematic text-lg text-primary">RHYTHMS</p>
                  <p className="text-xs text-muted-foreground">presents</p>
                </div>
              </div>
              <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
                E-TICKET
              </Badge>
            </div>

            <div className="text-center mb-6">
              <h2 className="font-cinematic text-2xl sm:text-3xl text-gold-gradient mb-1">
                70MM
              </h2>
              <p className="text-foreground font-medium">Short Film Contest</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Show</p>
                  <p className="text-foreground font-medium" data-testid="text-ticket-show">{show.name}</p>
                </div>
                <div className="flex gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Date</p>
                    <div className="flex items-center gap-1 text-foreground">
                      <Calendar className="h-3 w-3 text-primary" />
                      <span className="font-medium text-sm" data-testid="text-ticket-date">{show.date}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Time</p>
                    <div className="flex items-center gap-1 text-foreground">
                      <Clock className="h-3 w-3 text-primary" />
                      <span className="font-medium text-sm" data-testid="text-ticket-time">{show.time}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Venue</p>
                  <div className="flex items-center gap-1 text-foreground">
                    <MapPin className="h-3 w-3 text-primary" />
                    <span className="font-medium text-sm" data-testid="text-ticket-venue">{show.venue}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center sm:justify-end">
                <div className="bg-white p-3 rounded-lg">
                  <QRCodeSVG
                    value={`BOOKING:${booking.id}`}
                    size={120}
                    level="H"
                    includeMargin={false}
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-primary/20 my-6" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Booking ID</p>
                <p className="font-mono text-sm text-foreground" data-testid="text-booking-id">
                  {booking.id.slice(0, 8).toUpperCase()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Seats</p>
                <div className="flex flex-wrap gap-1" data-testid="text-ticket-seats">
                  {seats.map((seat) => (
                    <Badge
                      key={seat.id}
                      variant="outline"
                      className="bg-primary/10 text-primary border-primary/30 text-xs"
                    >
                      {seat.row}{seat.number}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Quantity</p>
                <p className="text-foreground font-medium" data-testid="text-ticket-quantity">{seats.length}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Total</p>
                <p className="text-primary font-cinematic text-lg" data-testid="text-ticket-total">
                  ₹{booking.totalAmount}
                </p>
              </div>
            </div>

            <Separator className="bg-primary/20 my-6" />

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">Name:</p>
                <p className="text-sm text-foreground" data-testid="text-customer-name">{booking.customerName}</p>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">Email:</p>
                <p className="text-sm text-foreground">{booking.customerEmail}</p>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">Phone:</p>
                <p className="text-sm text-foreground">{booking.customerPhone}</p>
              </div>
            </div>
          </div>

          <div className="bg-accent/50 border-t border-primary/20 p-4">
            <p className="text-xs text-muted-foreground text-center">
              Please arrive 15 minutes before showtime. This ticket is non-transferable.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 justify-center print:hidden">
        <Button
          variant="outline"
          className="border-primary/50 text-primary"
          onClick={handleDownload}
          data-testid="button-download-ticket"
        >
          <Download className="mr-2 h-4 w-4" />
          Download Ticket
        </Button>
        <Button
          variant="outline"
          className="border-primary/50 text-primary"
          onClick={handleShare}
          data-testid="button-share-ticket"
        >
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>
    </div>
  );
}
