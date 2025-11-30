import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { SeatGrid } from "@/components/seat-grid";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Film, Calendar, Clock, MapPin } from "lucide-react";
import { Link } from "wouter";
import type { Show, Seat } from "@shared/schema";

export default function SeatSelection() {
  const { showId } = useParams<{ showId: string }>();
  const [, setLocation] = useLocation();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const { data: show, isLoading: showLoading } = useQuery<Show>({
    queryKey: ["/api/shows", showId],
    enabled: !!showId,
    staleTime: 30000,
  });

  const { data: seats, isLoading: seatsLoading, refetch: refetchSeats } = useQuery<Seat[]>({
    queryKey: ["/api/shows", showId, "seats"],
    enabled: !!showId,
    staleTime: 10000,
    refetchInterval: 30000,
  });

  const handleSeatSelect = (seatId: string) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((id) => id !== seatId);
      }
      if (prev.length >= 10) {
        return prev;
      }
      return [...prev, seatId];
    });
  };

  const handleProceed = () => {
    if (selectedSeats.length > 0 && showId) {
      const seatsParam = selectedSeats.join(",");
      setLocation(`/checkout/${showId}?seats=${seatsParam}`);
    }
  };

  if (!showId) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="p-8 text-center">
            <p className="text-destructive">Show not found</p>
            <Link href="/shows">
              <Button variant="outline" className="mt-4">
                Back to Shows
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isLoading = showLoading || seatsLoading;

  return (
    <div className="min-h-screen pt-20" data-testid="page-seat-selection">
      <div className="spotlight">
        <section className="py-8 px-4">
          <div className="max-w-5xl mx-auto">
            <Link href="/shows">
              <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-primary" data-testid="button-back-shows">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Shows
              </Button>
            </Link>

            {isLoading || !show ? (
              <div className="space-y-4">
                <Skeleton className="h-10 w-64 bg-primary/10" />
                <Skeleton className="h-6 w-full max-w-md bg-primary/10" />
              </div>
            ) : (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <Film className="h-5 w-5 text-primary" />
                  <span className="text-sm text-primary font-medium">Select Your Seats</span>
                </div>
                <h1 className="font-cinematic text-3xl sm:text-4xl text-gold-gradient mb-4" data-testid="text-show-title">
                  {show.name}
                </h1>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{show.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{show.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{show.venue}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="py-8 px-4 pb-32">
        <div className="max-w-5xl mx-auto">
          {isLoading || !show || !seats ? (
            <Card className="border-primary/20 bg-card/50">
              <CardContent className="p-8">
                <div className="space-y-4">
                  <Skeleton className="h-40 w-full bg-primary/10" />
                  <div className="grid grid-cols-10 gap-2">
                    {Array.from({ length: 100 }).map((_, i) => (
                      <Skeleton key={i} className="h-8 w-8 bg-primary/10" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <SeatGrid
              show={show}
              seats={seats}
              selectedSeats={selectedSeats}
              onSeatSelect={handleSeatSelect}
              onProceed={handleProceed}
            />
          )}
        </div>
      </section>
    </div>
  );
}
