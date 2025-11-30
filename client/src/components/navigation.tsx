import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import rhythmsLogo from "@assets/rhythms-logo_1764469320579.png";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shows", label: "Shows" },
  { href: "/event-info", label: "Event Info" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glassmorphism" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-3" data-testid="link-home-logo">
            <img
              src={rhythmsLogo}
              alt="Rhythms Logo"
              className="h-12 w-12 md:h-14 md:w-14 object-contain"
            />
            <div className="hidden sm:block">
              <p className="font-cinematic text-lg text-primary tracking-wider">RHYTHMS</p>
              <p className="text-xs text-muted-foreground">GRIET Cultural Club</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={`font-medium tracking-wide transition-all duration-300 ${
                    location === item.href
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                  data-testid={`link-nav-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link href="/shows">
              <Button
                className="bg-gold-gradient text-primary-foreground font-semibold px-6 gold-glow"
                data-testid="button-book-tickets-nav"
              >
                Book Tickets
              </Button>
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden glassmorphism border-t border-primary/20 animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start font-medium ${
                    location === item.href
                      ? "text-primary bg-primary/10"
                      : "text-foreground/80"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
            <Link href="/shows">
              <Button
                className="w-full bg-gold-gradient text-primary-foreground font-semibold mt-4"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="button-book-tickets-mobile"
              >
                Book Tickets
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
