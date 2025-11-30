import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Instagram, 
  Facebook, 
  Youtube,
  MessageCircle,
  Clock,
  CheckCircle2
} from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "rhythms@griet.ac.in",
    link: "mailto:rhythms@griet.ac.in",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
    link: "tel:+919876543210",
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "Within 24 hours",
    link: null,
  },
];

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram", handle: "@rhythms_griet" },
  { icon: Facebook, href: "#", label: "Facebook", handle: "RhythmsGRIET" },
  { icon: Youtube, href: "#", label: "YouTube", handle: "RhythmsGRIET" },
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactForm) => {
    console.log("Contact form submitted:", data);
    setIsSubmitted(true);
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    form.reset();
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen pt-20" data-testid="page-contact">
      <div className="spotlight-hero">
        <section className="py-16 px-4 pb-8">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism mb-6 animate-fade-in">
              <MessageCircle className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">Get In Touch</span>
            </div>
            
            <h1 className="font-cinematic text-4xl sm:text-5xl md:text-6xl text-gold-gradient mb-6 animate-fade-in-up">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Have questions about 70MM or Rhythms? We'd love to hear from you.
            </p>
          </div>
        </section>
      </div>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-8">
              <Card className="border-primary/20 bg-card/50 overflow-visible" data-testid="card-contact-form">
                <CardHeader>
                  <CardTitle className="font-cinematic text-2xl text-primary flex items-center gap-2">
                    <Send className="h-6 w-6" />
                    Send us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="text-center py-8 animate-fade-in">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 mb-4">
                        <CheckCircle2 className="h-8 w-8 text-green-500" />
                      </div>
                      <h3 className="text-lg font-medium text-foreground mb-2">Message Sent!</h3>
                      <p className="text-muted-foreground">
                        Thank you for reaching out. We'll respond within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-foreground">Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Your name"
                                  className="bg-background/50 border-primary/20 focus:border-primary"
                                  data-testid="input-contact-name"
                                  {...field}
                                />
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
                              <FormLabel className="text-foreground">Email</FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="your@email.com"
                                  className="bg-background/50 border-primary/20 focus:border-primary"
                                  data-testid="input-contact-email"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-foreground">Subject</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="What is this about?"
                                  className="bg-background/50 border-primary/20 focus:border-primary"
                                  data-testid="input-contact-subject"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-foreground">Message</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us more..."
                                  className="bg-background/50 border-primary/20 focus:border-primary min-h-[120px] resize-none"
                                  data-testid="input-contact-message"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          className="w-full bg-gold-gradient text-primary-foreground font-semibold gold-glow"
                          data-testid="button-send-message"
                        >
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </Button>
                      </form>
                    </Form>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="border-primary/30 bg-card/50 gold-border-glow overflow-visible">
                <CardContent className="p-8">
                  <h3 className="font-cinematic text-xl text-primary mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    {contactInfo.map((info) => (
                      <div key={info.title} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                          <info.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{info.title}</p>
                          {info.link ? (
                            <a
                              href={info.link}
                              className="text-foreground hover:text-primary transition-colors"
                              data-testid={`link-contact-${info.title.toLowerCase()}`}
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-foreground">{info.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-card/50 overflow-visible">
                <CardContent className="p-8">
                  <h3 className="font-cinematic text-xl text-primary mb-6">Our Location</h3>
                  <div className="flex items-start gap-4 mb-6">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-foreground font-medium">GRIET Campus</p>
                      <p className="text-muted-foreground text-sm mt-1">
                        Gokaraju Rangaraju Institute of Engineering and Technology,
                        Bachupally, Kukatpally, Hyderabad, Telangana - 500090
                      </p>
                    </div>
                  </div>
                  <div className="w-full h-48 bg-muted/30 rounded-lg border border-primary/20 flex items-center justify-center">
                    <p className="text-muted-foreground text-sm">Map View</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-card/50 overflow-visible">
                <CardContent className="p-8">
                  <h3 className="font-cinematic text-xl text-primary mb-6">Follow Us</h3>
                  <div className="space-y-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        className="flex items-center gap-4 p-3 rounded-lg border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all group"
                        data-testid={`link-social-${social.label.toLowerCase()}`}
                      >
                        <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <social.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-foreground font-medium">{social.label}</p>
                          <p className="text-sm text-muted-foreground">{social.handle}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
