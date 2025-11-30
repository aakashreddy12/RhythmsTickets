import { Link } from "wouter";
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";
import rhythmsLogo from "@assets/rhythms-logo_1764469320579.png";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/shows", label: "Shows" },
  { href: "/event-info", label: "Event Info" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-primary/20" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={rhythmsLogo}
                alt="Rhythms Logo"
                className="h-16 w-16 object-contain"
              />
              <div>
                <p className="font-cinematic text-xl text-primary tracking-wider">RHYTHMS</p>
                <p className="text-sm text-muted-foreground">The Cultural Club</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Rhythms is the official cultural club of GRIET, dedicated to nurturing artistic talent and celebrating creativity through various events and competitions.
            </p>
          </div>

          <div>
            <h3 className="font-cinematic text-lg text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-cinematic text-lg text-primary mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Gokaraju Rangaraju Institute of Engineering and Technology,
                  Bachupally, Hyderabad - 500090
                </span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:rhythms@griet.ac.in" className="text-sm hover:text-primary transition-colors">
                  rhythms@griet.ac.in
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-cinematic text-lg text-primary mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover-elevate"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-sm text-muted-foreground">
                70MM Short Film Contest 2024
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Presented by Rhythms
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; 2024 Rhythms, GRIET. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Made with <span className="text-primary">love</span> for cinema
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
