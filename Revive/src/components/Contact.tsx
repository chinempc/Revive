import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "(555) 123-4567",
      link: "tel:+15551234567",
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@revivewellness.com",
      link: "mailto:info@revivewellness.com",
    },
    {
      icon: MapPin,
      title: "Location",
      details: "123 Wellness Way, Health City, HC 12345",
      link: "#",
    },
    {
      icon: Clock,
      title: "Hours",
      details: "Mon-Fri: 9AM-6PM, Sat: 10AM-4PM",
      link: "#",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-foreground/5" />
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-white/90">
            Take the first step towards a healthier, happier you. Book your consultation today.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card key={index} className="bg-white/95 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:shadow-bold">
                <CardContent className="pt-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary mx-auto flex items-center justify-center">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground">{info.title}</h3>
                  <a 
                    href={info.link}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors block"
                  >
                    {info.details}
                  </a>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button 
            variant="hero" 
            size="lg" 
            className="text-lg px-12 py-7 h-auto bg-white text-primary hover:bg-white/90 shadow-bold"
          >
            Book Your Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
