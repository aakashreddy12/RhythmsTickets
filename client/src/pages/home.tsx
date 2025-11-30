import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/hero-section";
import { ShowCard } from "@/components/show-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Film, Award, Users, Star, ArrowRight } from "lucide-react";
import type { Show } from "@shared/schema";

const highlights = [
  {
    icon: Film,
    title: "50+ Short Films",
    description: "Curated selection of the best short films from talented filmmakers",
  },
  {
    icon: Award,
    title: "Cash Prizes",
    description: "Win exciting cash prizes and recognition for your creative work",
  },
  {
    icon: Users,
    title: "Industry Experts",
    description: "Learn from renowned filmmakers and industry professionals",
  },
  {
    icon: Star,
    title: "Networking",
    description: "Connect with fellow cinema enthusiasts and future collaborators",
  },
];

function ShowCardSkeleton() {
  return (
    <Card className="border-primary/20 bg-card/50">
      <CardContent className="p-6 space-y-4">
        <Skeleton className="h-8 w-32 bg-primary/10" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full bg-primary/10" />
          <Skeleton className="h-4 w-3/4 bg-primary/10" />
        </div>
        <Skeleton className="h-10 w-full bg-primary/10" />
      </CardContent>
    </Card>
  );
}

export default function Home() {
  const { data: shows, isLoading } = useQuery<Show[]>({
    queryKey: ["/api/shows"],
    staleTime: 30000,
  });

  return (
    <div className="min-h-screen" data-testid="page-home">
      <HeroSection />

      <section className="py-20 px-4 bg-gradient-to-b from-background to-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-cinematic text-3xl sm:text-4xl md:text-5xl text-gold-gradient mb-4">
              Why Attend 70MM?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the magic of short cinema in a premium setting
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <Card
                key={item.title}
                className="border-primary/20 bg-card/50 backdrop-blur-sm group hover:border-primary/40 transition-all duration-500 animate-fade-in-up overflow-visible"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-cinematic text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <div>
              <h2 className="font-cinematic text-3xl sm:text-4xl text-gold-gradient mb-2">
                Available Shows
              </h2>
              <p className="text-muted-foreground">
                Choose your preferred show timing
              </p>
            </div>
            <Link href="/shows">
              <Button variant="outline" className="border-primary/50 text-primary group" data-testid="button-view-all-shows">
                View All Shows
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <ShowCardSkeleton key={i} />
              ))}
            </div>
          ) : shows && shows.length > 0 ? (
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
          ) : (
            <Card className="border-primary/20 bg-card/50">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">No shows available at the moment.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-card/50 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glassmorphism rounded-2xl p-8 sm:p-12 gold-border-glow animate-fade-in-up">
            <h2 className="font-cinematic text-3xl sm:text-4xl text-gold-gradient mb-4">
              Ready to Experience Cinema?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Don't miss out on this extraordinary celebration of short filmmaking. 
              Book your tickets now and be part of the 70MM experience.
            </p>
            <Link href="/shows">
              <Button
                size="lg"
                className="bg-gold-gradient text-primary-foreground font-semibold px-10 py-6 text-lg gold-glow animate-glow-pulse"
                data-testid="button-book-now-cta"
              >
                <Film className="mr-2 h-5 w-5" />
                Book Your Tickets Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
