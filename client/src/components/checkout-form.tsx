import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { User, Mail, Phone, CreditCard, Calendar, Clock, MapPin, Ticket } from "lucide-react";
import { customerDetailsSchema, type CustomerDetails, type Show, type Seat } from "@shared/schema";

interface CheckoutFormProps {
  show: Show;
  selectedSeats: Seat[];
  onSubmit: (data: CustomerDetails) => void;
  isLoading?: boolean;
}

export function CheckoutForm({ show, selectedSeats, onSubmit, isLoading }: CheckoutFormProps) {
  const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const form = useForm<CustomerDetails>({
    resolver: zodResolver(customerDetailsSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
      <div className="lg:col-span-2">
        <Card className="border-primary/20 bg-card/80 backdrop-blur-sm" data-testid="card-checkout-form">
          <CardHeader className="border-b border-primary/20">
            <CardTitle className="font-cinematic text-2xl text-primary flex items-center gap-2">
              <User className="h-6 w-6" />
              Your Details
            </CardTitle>
            <p className="text-muted-foreground text-sm mt-1">
              Please fill in your information to complete the booking
            </p>
          </CardHeader>

          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Full Name</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Enter your full name"
                            className="pl-10 bg-background/50 border-primary/20 focus:border-primary"
                            data-testid="input-name"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Email Address</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="Enter your email"
                            className="pl-10 bg-background/50 border-primary/20 focus:border-primary"
                            data-testid="input-email"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Phone Number</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            type="tel"
                            placeholder="Enter your phone number"
                            className="pl-10 bg-background/50 border-primary/20 focus:border-primary"
                            data-testid="input-phone"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gold-gradient text-primary-foreground font-semibold text-lg py-6 gold-glow"
                    disabled={isLoading}
                    data-testid="button-confirm-booking"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <>
                        <CreditCard className="mr-2 h-5 w-5" />
                        Confirm Booking - ₹{totalAmount}
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card className="border-primary/30 bg-card/80 backdrop-blur-sm gold-border-glow sticky top-24" data-testid="card-order-summary">
          <CardHeader className="border-b border-primary/20">
            <CardTitle className="font-cinematic text-xl text-primary flex items-center gap-2">
              <Ticket className="h-5 w-5" />
              Order Summary
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6 space-y-4">
            <div>
              <h4 className="font-cinematic text-lg text-foreground">{show.name}</h4>
              <p className="text-sm text-muted-foreground mt-1">{show.description}</p>
            </div>

            <Separator className="bg-primary/20" />

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="text-foreground">{show.date}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-foreground">{show.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-foreground">{show.venue}</span>
              </div>
            </div>

            <Separator className="bg-primary/20" />

            <div>
              <p className="text-sm text-muted-foreground mb-2">Selected Seats</p>
              <div className="flex flex-wrap gap-2">
                {selectedSeats.map((seat) => (
                  <Badge
                    key={seat.id}
                    variant="secondary"
                    className="bg-primary/20 text-primary border-primary/30"
                  >
                    {seat.row}{seat.number}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator className="bg-primary/20" />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tickets ({selectedSeats.length}x)</span>
                <span className="text-foreground">₹{selectedSeats.length * show.price}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Convenience Fee</span>
                <span className="text-foreground">₹0</span>
              </div>
            </div>

            <Separator className="bg-primary/20" />

            <div className="flex justify-between items-center">
              <span className="font-medium text-foreground">Total Amount</span>
              <span className="text-2xl font-cinematic text-primary" data-testid="text-order-total">
                ₹{totalAmount}
              </span>
            </div>
          </CardContent>

          <CardFooter className="border-t border-primary/20 pt-4">
            <p className="text-xs text-muted-foreground text-center w-full">
              By proceeding, you agree to our terms and conditions
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
