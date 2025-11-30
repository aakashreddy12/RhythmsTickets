import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Film, Ticket, ChevronDown } from "lucide-react";

export function HeroSection() {
  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 bg-background" />
      
      <div className="absolute inset-0 spotlight-hero" />
      
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-primary/40 rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-primary/30 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-40 left-1/4 w-1.5 h-1.5 bg-primary/35 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary/25 rounded-full animate-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute bottom-1/4 right-10 w-2 h-2 bg-primary/30 rounded-full animate-pulse" style={{ animationDelay: "0.8s" }} />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism mb-8 animate-fade-in">
          <Film className="h-4 w-4 text-primary" />
          <span className="text-sm text-primary font-medium">A Cinematic Experience Awaits</span>
        </div>

        <h1 className="font-cinematic text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <span className="text-gold-gradient">70MM</span>
        </h1>
        
        <h2 className="font-cinematic text-2xl sm:text-3xl md:text-4xl text-foreground mb-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Short Film Contest
        </h2>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          Presented by <span className="text-primary font-semibold">Rhythms</span>
        </p>
        
        <p className="text-sm md:text-base text-muted-foreground/80 max-w-xl mx-auto mb-12 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          The Official Cultural Club of GRIET
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <Link href="/shows">
            <Button
              size="lg"
              className="bg-gold-gradient text-primary-foreground font-semibold px-8 py-6 text-lg gold-glow animate-glow-pulse group"
              data-testid="button-book-tickets-hero"
            >
              <Ticket className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              Book Tickets
            </Button>
          </Link>
          
          <Link href="/event-info">
            <Button
              variant="outline"
              size="lg"
              className="border-primary/50 text-primary hover:bg-primary/10 font-semibold px-8 py-6 text-lg"
              data-testid="button-about-event"
            >
              About Event
            </Button>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-cinematic text-primary font-bold">3</p>
            <p className="text-sm text-muted-foreground mt-1">Shows</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-cinematic text-primary font-bold">300</p>
            <p className="text-sm text-muted-foreground mt-1">Seats</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-cinematic text-primary font-bold">1</p>
            <p className="text-sm text-muted-foreground mt-1">Day</p>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary/60 hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll down"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="h-8 w-8" />
      </button>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
