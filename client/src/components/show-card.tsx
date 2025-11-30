import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Ticket } from "lucide-react";
import type { Show } from "@shared/schema";

interface ShowCardProps {
  show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
  const isAvailable = show.availableSeats > 0;
  const isLimitedSeats = show.availableSeats < 20 && show.availableSeats > 0;

  return (
    <Card
      className="group relative overflow-visible border-primary/30 bg-card/80 backdrop-blur-sm gold-border-glow transition-all duration-500 hover:border-primary/60"
      data-testid={`card-show-${show.id}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
      
      <CardHeader className="relative pb-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-cinematic text-2xl text-primary tracking-wide" data-testid={`text-show-name-${show.id}`}>
              {show.name}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">{show.description}</p>
          </div>
          {isLimitedSeats && (
            <Badge variant="secondary" className="bg-destructive/20 text-destructive border-destructive/30 whitespace-nowrap">
              Limited Seats
            </Badge>
          )}
          {!isAvailable && (
            <Badge variant="secondary" className="bg-muted text-muted-foreground whitespace-nowrap">
              Sold Out
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="relative space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-foreground/90">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-sm">{show.date}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/90">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-sm">{show.time}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/90">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm">{show.venue}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/90">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm" data-testid={`text-available-seats-${show.id}`}>
              {show.availableSeats} / {show.totalSeats} seats
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Price per seat</p>
              <p className="text-2xl font-cinematic text-primary" data-testid={`text-price-${show.id}`}>
                ₹{show.price}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Availability</p>
              <div className="w-24 h-2 bg-muted rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${(show.availableSeats / show.totalSeats) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="relative pt-0">
        <Link href={`/shows/${show.id}/seats`} className="w-full">
          <Button
            className={`w-full font-semibold ${
              isAvailable
                ? "bg-gold-gradient text-primary-foreground gold-glow"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
            disabled={!isAvailable}
            data-testid={`button-book-now-${show.id}`}
          >
            <Ticket className="mr-2 h-4 w-4" />
            {isAvailable ? "Book Now" : "Sold Out"}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
