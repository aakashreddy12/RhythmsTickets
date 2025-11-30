import { useQuery } from "@tanstack/react-query";
import { ShowCard } from "@/components/show-card";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Film, Calendar, Info } from "lucide-react";
import type { Show } from "@shared/schema";

function ShowCardSkeleton() {
  return (
    <Card className="border-primary/20 bg-card/50">
      <CardContent className="p-6 space-y-4">
        <div className="flex justify-between">
          <Skeleton className="h-8 w-32 bg-primary/10" />
          <Skeleton className="h-6 w-20 bg-primary/10" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-full bg-primary/10" />
          <Skeleton className="h-4 w-3/4 bg-primary/10" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-4 w-24 bg-primary/10" />
          <Skeleton className="h-4 w-24 bg-primary/10" />
        </div>
        <Skeleton className="h-10 w-full bg-primary/10" />
      </CardContent>
    </Card>
  );
}

export default function Shows() {
  const { data: shows, isLoading, error } = useQuery<Show[]>({
    queryKey: ["/api/shows"],
    staleTime: 30000,
  });

  return (
    <div className="min-h-screen pt-20" data-testid="page-shows">
      <div className="spotlight-hero">
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism mb-6 animate-fade-in">
              <Film className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">December 15, 2024</span>
            </div>
            
            <h1 className="font-cinematic text-4xl sm:text-5xl md:text-6xl text-gold-gradient mb-4 animate-fade-in-up">
              Available Shows
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Choose from three exciting shows throughout the day. Each show offers a unique lineup of short films.
            </p>
          </div>
        </section>
      </div>

      <section className="py-8 px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <Card className="border-primary/20 bg-accent/30 mb-8 overflow-visible">
            <CardContent className="p-4 flex items-start gap-3">
              <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">Booking Information</p>
                <p>All shows are held at the GRIET Auditorium. Gates open 30 minutes before each show. 
                   Tickets are non-refundable but transferable. Please arrive early to avoid delays.</p>
              </div>
            </CardContent>
          </Card>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <ShowCardSkeleton key={i} />
              ))}
            </div>
          ) : error || !shows ? (
            <Card className="border-destructive/20 bg-destructive/5">
              <CardContent className="p-8 text-center">
                <p className="text-destructive">Failed to load shows. Please try again later.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shows.map((show, index) => (
                <div
                  key={show.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ShowCard show={show} />
                </div>
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
            <Card className="border-primary/20 bg-card/50 inline-block overflow-visible">
              <CardContent className="p-6">
                <div className="flex items-center gap-6 flex-wrap justify-center">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span className="text-foreground font-medium">December 15, 2024</span>
                  </div>
                  <div className="w-px h-6 bg-primary/30 hidden sm:block" />
                  <div className="text-muted-foreground">
                    <span className="text-primary font-medium">{shows?.length || 3} Shows</span> • Multiple timings available
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
