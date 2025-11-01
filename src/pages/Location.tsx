import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Clock, Phone, Mail, Printer } from "lucide-react";

const Location = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-primary/10 to-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Visit Our Clinic</h1>
              <p className="text-xl text-muted-foreground">
                Conveniently located to serve you better
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information and Map */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
              {/* Contact Information */}
              <div className="space-y-8 animate-fade-in">
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
                
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">Address</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        400 29th Street<br />
                        Suite 308<br />
                        Oakland, CA 94609
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Phone</h3>
                      <a href="tel:5551234567" className="text-muted-foreground hover:text-primary transition-colors">
                        (510) 513-8681
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Printer className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Fax</h3>
                      <p className="text-muted-foreground">
                        (510) 279-0125
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Email</h3>
                      <a href="mailto:info@springlifewellness.com" className="text-muted-foreground hover:text-primary transition-colors">
                        springlifehealthwellness@gmail.com
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Hours</h3>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                        <p>Saturday: 9:00 AM - 3:00 PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3">Parking Information</h3>
                    <p className="text-primary-foreground/90 leading-relaxed">
                      Free parking is available in our dedicated lot located behind the building. Accessible parking spaces are available near the main entrance.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Map Section */}
              <div className="animate-fade-in-up">
                <h2 className="text-3xl font-bold mb-8">Find Us</h2>
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152.4914819654345!2d-122.27009!3d37.8182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f80b6bd8a3b85%3A0x7b9b4f7f9b6b4f7f!2s400%2029th%20St%20%23308%2C%20Oakland%2C%20CA%2094609!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                      width="100%"
                      height="600"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Spring Life Health & Wellness Location"
                    />
                  </CardContent>
                </Card>

                <Card className="mt-8">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3">Directions</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      We are conveniently located in Oakland, easily accessible from major highways. Take Exit 12 and follow the signs to 29th Street. Our clinic is on the third floor in Suite 308.
                    </p>
                    <a 
                      href="https://www.google.com/maps/dir/?api=1&destination=400+29th+Street+Suite+308+Oakland+CA+94609" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
                    >
                      <MapPin className="w-4 h-4" />
                      Get Directions
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Location;
