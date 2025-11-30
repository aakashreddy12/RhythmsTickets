import { useMemo } from "react";
import { useParams, useLocation, useSearch } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckoutForm } from "@/components/checkout-form";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Show, Seat, CustomerDetails } from "@shared/schema";

export default function Checkout() {
  const { showId } = useParams<{ showId: string }>();
  const searchString = useSearch();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const seatsParam = new URLSearchParams(searchString).get("seats");
  const selectedSeatIds = seatsParam ? seatsParam.split(",") : [];

  const { data: show, isLoading: showLoading } = useQuery<Show>({
    queryKey: ["/api/shows", showId],
    enabled: !!showId,
    staleTime: 30000,
  });

  const { data: allSeats } = useQuery<Seat[]>({
    queryKey: ["/api/shows", showId, "seats"],
    enabled: !!showId,
    staleTime: 10000,
  });

  const selectedSeats: Seat[] = useMemo(() => {
    if (!allSeats) {
      return selectedSeatIds.map((seatId) => {
        const parts = seatId.split("-");
        const seatPart = parts[parts.length - 1];
        const row = seatPart.charAt(0);
        const number = parseInt(seatPart.slice(1), 10);
        return {
          id: seatId,
          showId: showId || "",
          row,
          number,
          status: "selected" as const,
          price: show?.price || 150,
        };
      });
    }
    return allSeats.filter((seat) => selectedSeatIds.includes(seat.id));
  }, [allSeats, selectedSeatIds, showId, show?.price]);

  const bookingMutation = useMutation({
    mutationFn: async (data: CustomerDetails) => {
      const bookingData = {
        showId,
        customerName: data.name,
        customerEmail: data.email,
        customerPhone: data.phone,
        seats: selectedSeatIds,
        totalAmount: selectedSeats.reduce((sum, seat) => sum + seat.price, 0),
      };
      return apiRequest("POST", "/api/bookings", bookingData);
    },
    onSuccess: async (response) => {
      const booking = await response.json();
      queryClient.invalidateQueries({ queryKey: ["/api/shows"] });
      queryClient.invalidateQueries({ queryKey: ["/api/shows", showId, "seats"] });
      
      localStorage.setItem(`booking_${booking.id}`, JSON.stringify({
        id: booking.id,
        showId: booking.showId,
        customerName: booking.customerName,
        customerEmail: booking.customerEmail,
        customerPhone: booking.customerPhone,
        seats: booking.seats,
        totalAmount: booking.totalAmount,
        bookingDate: booking.bookingDate,
        status: booking.status,
        qrCode: booking.qrCode,
      }));
      
      setLocation(`/ticket/${booking.id}`);
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: CustomerDetails) => {
    if (!showId || selectedSeatIds.length === 0) {
      toast({
        title: "Invalid Selection",
        description: "Please select at least one seat to proceed.",
        variant: "destructive",
      });
      return;
    }

    bookingMutation.mutate(data);
  };

  if (!showId || selectedSeatIds.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="p-8 text-center">
            <p className="text-destructive mb-4">No seats selected</p>
            <Link href="/shows">
              <Button variant="outline">
                Back to Shows
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" data-testid="page-checkout">
      <div className="spotlight">
        <section className="py-8 px-4">
          <div className="max-w-5xl mx-auto">
            <Link href={`/shows/${showId}/seats`}>
              <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-primary" data-testid="button-back-seats">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Seat Selection
              </Button>
            </Link>

            <div className="mb-8">
              <h1 className="font-cinematic text-3xl sm:text-4xl text-gold-gradient mb-2">
                Complete Your Booking
              </h1>
              <p className="text-muted-foreground">
                Fill in your details to confirm your tickets
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="py-8 px-4 pb-20">
        <div className="max-w-5xl mx-auto">
          {showLoading || !show ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="border-primary/20 bg-card/50">
                  <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-8 w-40 bg-primary/10" />
                    <Skeleton className="h-12 w-full bg-primary/10" />
                    <Skeleton className="h-12 w-full bg-primary/10" />
                    <Skeleton className="h-12 w-full bg-primary/10" />
                    <Skeleton className="h-14 w-full bg-primary/10" />
                  </CardContent>
                </Card>
              </div>
              <div className="lg:col-span-1">
                <Card className="border-primary/20 bg-card/50">
                  <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-8 w-32 bg-primary/10" />
                    <Skeleton className="h-4 w-full bg-primary/10" />
                    <Skeleton className="h-4 w-full bg-primary/10" />
                    <Skeleton className="h-4 w-full bg-primary/10" />
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <>
              <CheckoutForm
                show={show}
                selectedSeats={selectedSeats}
                onSubmit={handleSubmit}
                isLoading={bookingMutation.isPending}
              />

              <Card className="mt-8 border-primary/20 bg-card/50 overflow-visible">
                <CardContent className="p-4 flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Your booking information is secure and encrypted. We will never share your details with third parties.
                  </p>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
