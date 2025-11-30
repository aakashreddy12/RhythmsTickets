import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Monitor, Info, ChevronLeft, ChevronRight } from "lucide-react";
import type { Seat, Show } from "@shared/schema";

interface SeatGridProps {
  show: Show;
  seats: Seat[];
  selectedSeats: string[];
  onSeatSelect: (seatId: string) => void;
  onProceed: () => void;
}

export function SeatGrid({ show, seats, selectedSeats, onSeatSelect, onProceed }: SeatGridProps) {
  const [hoveredSeat, setHoveredSeat] = useState<string | null>(null);

  const rows = useMemo(() => {
    const groupedSeats: Record<string, Seat[]> = {};
    seats.forEach((seat) => {
      if (!groupedSeats[seat.row]) {
        groupedSeats[seat.row] = [];
      }
      groupedSeats[seat.row].push(seat);
    });
    Object.values(groupedSeats).forEach((row) => {
      row.sort((a, b) => a.number - b.number);
    });
    return Object.entries(groupedSeats).sort(([a], [b]) => a.localeCompare(b));
  }, [seats]);

  const totalAmount = selectedSeats.length * show.price;

  const getSeatStatus = (seat: Seat) => {
    if (selectedSeats.includes(seat.id)) return "selected";
    if (seat.status === "booked") return "booked";
    return "available";
  };

  const getSeatClasses = (seat: Seat) => {
    const status = getSeatStatus(seat);
    const baseClasses = "w-8 h-8 sm:w-10 sm:h-10 rounded-md flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer";
    
    switch (status) {
      case "selected":
        return `${baseClasses} bg-primary text-primary-foreground border-2 border-primary gold-glow-intense scale-105`;
      case "booked":
        return `${baseClasses} bg-muted/30 text-muted-foreground/50 border border-muted cursor-not-allowed`;
      default:
        return `${baseClasses} bg-muted/60 text-foreground/80 border border-border hover:border-primary hover:bg-accent`;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-full max-w-md mx-auto">
          <div className="flex-1 h-3 bg-gradient-to-r from-transparent via-primary/60 to-primary rounded-l-full" />
          <div className="px-4 py-2 bg-primary/20 border border-primary/40 rounded-lg mx-2">
            <Monitor className="h-6 w-6 text-primary mx-auto" />
            <p className="text-xs text-primary mt-1 font-medium">SCREEN</p>
          </div>
          <div className="flex-1 h-3 bg-gradient-to-l from-transparent via-primary/60 to-primary rounded-r-full" />
        </div>
        <p className="text-muted-foreground text-sm mt-4">All eyes this way please</p>
      </div>

      <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-visible" data-testid="card-seat-grid">
        <CardHeader className="text-center border-b border-primary/20">
          <CardTitle className="font-cinematic text-xl text-primary">Select Your Seats</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">Click on available seats to select</p>
        </CardHeader>

        <CardContent className="p-4 sm:p-6">
          <div className="flex justify-center mb-6">
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-muted/60 border border-border" />
                <span className="text-sm text-muted-foreground">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-primary border-2 border-primary gold-glow" />
                <span className="text-sm text-muted-foreground">Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-muted/30 border border-muted" />
                <span className="text-sm text-muted-foreground">Booked</span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto pb-4">
            <div className="min-w-max flex flex-col items-center gap-2">
              {rows.map(([rowLabel, rowSeats]) => (
                <div key={rowLabel} className="flex items-center gap-2">
                  <span className="w-6 text-center text-sm font-medium text-primary">{rowLabel}</span>
                  <div className="flex gap-1 sm:gap-2">
                    {rowSeats.slice(0, Math.floor(rowSeats.length / 2)).map((seat) => (
                      <button
                        key={seat.id}
                        className={getSeatClasses(seat)}
                        onClick={() => seat.status !== "booked" && onSeatSelect(seat.id)}
                        onMouseEnter={() => setHoveredSeat(seat.id)}
                        onMouseLeave={() => setHoveredSeat(null)}
                        disabled={seat.status === "booked"}
                        data-testid={`button-seat-${seat.row}${seat.number}`}
                        aria-label={`Seat ${seat.row}${seat.number}`}
                      >
                        {seat.number}
                      </button>
                    ))}
                    <div className="w-6 sm:w-8" />
                    {rowSeats.slice(Math.floor(rowSeats.length / 2)).map((seat) => (
                      <button
                        key={seat.id}
                        className={getSeatClasses(seat)}
                        onClick={() => seat.status !== "booked" && onSeatSelect(seat.id)}
                        onMouseEnter={() => setHoveredSeat(seat.id)}
                        onMouseLeave={() => setHoveredSeat(null)}
                        disabled={seat.status === "booked"}
                        data-testid={`button-seat-${seat.row}${seat.number}`}
                        aria-label={`Seat ${seat.row}${seat.number}`}
                      >
                        {seat.number}
                      </button>
                    ))}
                  </div>
                  <span className="w-6 text-center text-sm font-medium text-primary">{rowLabel}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-primary/30 bg-card/80 backdrop-blur-sm gold-border-glow sticky bottom-4" data-testid="card-booking-summary">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-2 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <p className="text-sm text-muted-foreground">Selected Seats:</p>
                {selectedSeats.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {selectedSeats.map((seatId) => {
                      const seat = seats.find((s) => s.id === seatId);
                      return seat ? (
                        <Badge key={seatId} variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                          {seat.row}{seat.number}
                        </Badge>
                      ) : null;
                    })}
                  </div>
                ) : (
                  <span className="text-sm text-muted-foreground/60">None</span>
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-sm text-muted-foreground">Total Amount:</p>
                <p className="text-2xl font-cinematic text-primary" data-testid="text-total-amount">
                  ₹{totalAmount}
                </p>
                <span className="text-xs text-muted-foreground">
                  ({selectedSeats.length} x ₹{show.price})
                </span>
              </div>
            </div>
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gold-gradient text-primary-foreground font-semibold px-8 gold-glow"
              disabled={selectedSeats.length === 0}
              onClick={onProceed}
              data-testid="button-proceed-to-pay"
            >
              Proceed to Pay
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
