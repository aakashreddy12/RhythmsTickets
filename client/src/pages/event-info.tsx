import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import { 
  Film, 
  Music, 
  Users, 
  Award, 
  Calendar, 
  MapPin, 
  Target,
  Star,
  Heart,
  Sparkles,
  Ticket
} from "lucide-react";
import rhythmsLogo from "@assets/rhythms-logo_1764469320579.png";

const timeline = [
  { year: "2015", event: "Rhythms was founded as a small group of passionate artists" },
  { year: "2017", event: "First major cultural fest organized with 500+ participants" },
  { year: "2019", event: "70MM Short Film Contest was introduced" },
  { year: "2022", event: "Expanded to include inter-college competitions" },
  { year: "2024", event: "Celebrating the 5th edition of 70MM with nationwide participation" },
];

const contestCategories = [
  { title: "Drama", description: "Emotional narratives that connect with the heart" },
  { title: "Comedy", description: "Films that bring joy and laughter" },
  { title: "Documentary", description: "Real stories that inspire change" },
  { title: "Experimental", description: "Pushing the boundaries of filmmaking" },
];

export default function EventInfo() {
  return (
    <div className="min-h-screen pt-20" data-testid="page-event-info">
      <div className="spotlight-hero">
        <section className="py-16 px-4 pb-8">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism mb-6 animate-fade-in">
              <Film className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">The Story Behind</span>
            </div>
            
            <h1 className="font-cinematic text-4xl sm:text-5xl md:text-6xl text-gold-gradient mb-6 animate-fade-in-up">
              About 70MM
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              A celebration of storytelling, creativity, and the magic of cinema
            </p>
          </div>
        </section>
      </div>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={rhythmsLogo}
                  alt="Rhythms Logo"
                  className="h-20 w-20 object-contain"
                />
                <div>
                  <h2 className="font-cinematic text-3xl text-gold-gradient">Rhythms</h2>
                  <p className="text-muted-foreground">The Cultural Club of GRIET</p>
                </div>
              </div>
              
              <p className="text-foreground/90 leading-relaxed">
                Rhythms is the official cultural club of Gokaraju Rangaraju Institute of Engineering 
                and Technology (GRIET), Hyderabad. Established with a vision to nurture artistic 
                talent and celebrate creativity, Rhythms has become the heart of cultural activities 
                in the institution.
              </p>
              
              <p className="text-foreground/90 leading-relaxed">
                From music and dance to drama and filmmaking, Rhythms provides a platform for students 
                to explore and showcase their artistic abilities. Our events bring together thousands 
                of participants and spectators, creating unforgettable experiences.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Music className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">15+</p>
                    <p className="text-sm text-muted-foreground">Annual Events</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">5000+</p>
                    <p className="text-sm text-muted-foreground">Participants</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="border-primary/30 bg-card/50 backdrop-blur-sm gold-border-glow overflow-visible">
              <CardContent className="p-8">
                <h3 className="font-cinematic text-xl text-primary mb-6">Our Journey</h3>
                <div className="space-y-6">
                  {timeline.map((item, index) => (
                    <div key={item.year} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-sm font-medium text-primary">
                          {item.year.slice(2)}
                        </div>
                        {index < timeline.length - 1 && (
                          <div className="w-px h-full bg-primary/20 my-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="text-sm text-primary font-medium">{item.year}</p>
                        <p className="text-muted-foreground text-sm mt-1">{item.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-card/50 to-background">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-cinematic text-3xl sm:text-4xl text-gold-gradient mb-4">
              What is 70MM?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The ultimate short film competition that brings together emerging filmmakers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="border-primary/20 bg-card/50 overflow-visible">
              <CardContent className="p-8">
                <Target className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-cinematic text-xl text-foreground mb-3">Our Mission</h3>
                <p className="text-muted-foreground">
                  To discover and celebrate the next generation of filmmakers. 70MM provides a 
                  platform for aspiring directors, cinematographers, and storytellers to showcase 
                  their talent and get recognized by industry professionals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 overflow-visible">
              <CardContent className="p-8">
                <Star className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-cinematic text-xl text-foreground mb-3">What We Offer</h3>
                <p className="text-muted-foreground">
                  Cash prizes worth ₹50,000, certificates of recognition, networking opportunities 
                  with industry experts, and a chance to screen your film in front of a live 
                  audience of 500+ cinema enthusiasts.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {contestCategories.map((category) => (
              <Card key={category.title} className="border-primary/20 bg-card/30 overflow-visible">
                <CardContent className="p-4 text-center">
                  <Sparkles className="h-6 w-6 text-primary mx-auto mb-2" />
                  <h4 className="font-medium text-foreground">{category.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <Card className="border-primary/30 bg-card/50 overflow-visible">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="font-cinematic text-2xl text-gold-gradient mb-4">
                    70MM 2024 Edition
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    This year marks the 5th anniversary of 70MM. We're celebrating with bigger 
                    prizes, more categories, and special guest judges from the film industry.
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-foreground">
                      <Calendar className="h-5 w-5 text-primary" />
                      <span>December 15, 2024</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span>GRIET Auditorium, Bachupally, Hyderabad</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground">
                      <Award className="h-5 w-5 text-primary" />
                      <span>Cash prizes worth ₹50,000</span>
                    </div>
                  </div>
                </div>

                <div className="text-center md:text-right">
                  <p className="text-muted-foreground mb-4">Don't miss this cinematic experience</p>
                  <Link href="/shows">
                    <Button
                      size="lg"
                      className="bg-gold-gradient text-primary-foreground font-semibold px-8 gold-glow"
                      data-testid="button-book-tickets-event"
                    >
                      <Ticket className="mr-2 h-5 w-5" />
                      Book Your Tickets
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-card/50 to-background">
        <div className="max-w-3xl mx-auto text-center">
          <Heart className="h-10 w-10 text-primary mx-auto mb-6" />
          <h3 className="font-cinematic text-2xl text-gold-gradient mb-4">
            From the Heart of Rhythms
          </h3>
          <blockquote className="text-lg text-foreground/90 italic leading-relaxed">
            "70MM is more than a competition – it's a celebration of dreams, stories, and the 
            boundless creativity of young minds. Every frame screened here is a testament to the 
            passion that drives our community."
          </blockquote>
          <p className="mt-4 text-muted-foreground">— The Rhythms Team</p>
        </div>
      </section>
    </div>
  );
}
