import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Film, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4" data-testid="page-not-found">
      <div className="spotlight-hero absolute inset-0" />
      
      <Card className="relative border-primary/30 bg-card/80 backdrop-blur-sm max-w-md w-full gold-border-glow overflow-visible">
        <CardContent className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Film className="h-8 w-8 text-primary" />
          </div>
          
          <h1 className="font-cinematic text-4xl text-gold-gradient mb-4">404</h1>
          <h2 className="text-xl font-medium text-foreground mb-2">Scene Not Found</h2>
          <p className="text-muted-foreground mb-8">
            Looks like this scene didn't make the final cut. Let's get you back to the main feature.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <Button className="bg-gold-gradient text-primary-foreground font-semibold gold-glow" data-testid="button-home">
                <Home className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-primary/50 text-primary"
              onClick={() => window.history.back()}
              data-testid="button-go-back"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
