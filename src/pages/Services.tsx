import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Scale, Apple, Pill, Stethoscope, TestTube2, Droplets } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import heroAthleticWomen from "@/assets/service-lifestyle.jpg";

const services = [
  {
    icon: Scale,
    category: "Medical",
    title: "Medical Weight Loss",
    description: "Personalized weight loss programs supervised by medical professionals. We use proven methods including medication management, nutritional guidance, and ongoing support.",
    image: heroAthleticWomen,
    serviceValue: "weight-loss",
  },
  {
    icon: Droplets,
    category: "IV",
    title: "IV Therapy & Wellness",
    description: "Customized IV nutrient therapy to boost energy, enhance immunity, and optimize overall wellness. Our medical-grade treatments are tailored to your specific needs.",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80",
    serviceValue: "iv-therapy",
  },
  {
    icon: Apple,
    category: "Nutrition",
    title: "Nutrition Counseling",
    description: "Expert dietary guidance from certified nutritionists. Custom meal plans and ongoing support to help you achieve your health goals through proper nutrition.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    serviceValue: "nutrition",
  },
  {
    icon: Stethoscope,
    category: "Preventive",
    title: "Health Physicals",
    description: "Comprehensive health examinations and preventive care. Stay ahead of health concerns with thorough annual physicals and personalized wellness plans.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80",
    serviceValue: "physical",
  },
  {
    icon: TestTube2,
    category: "Testing",
    title: "STD Testing & Treatment",
    description: "Confidential testing and treatment services in a professional, judgment-free environment. Your privacy and health are our top priorities.",
    image: "https://images.unsplash.com/photo-1599557835469-4a97cdfd6391?w=800&q=80",
    serviceValue: "std-testing",
  },
  {
    icon: Pill,
    category: "Pharmacy",
    title: "Medication Refills",
    description: "Convenient medication management and refills for your ongoing wellness needs. Quick, easy process with automatic refill reminders.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80",
    serviceValue: "medication",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-primary/10 via-background to-background relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(76,175,80,0.1),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,195,74,0.1),transparent_50%)]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
              <p className="text-xl text-muted-foreground">
                Comprehensive wellness solutions designed to help you achieve your health goals and live your best life
              </p>
            </div>
          </div>
        </section>

        {/* Services with Wavy Connecting Lines */}
        <section className="py-20 relative overflow-hidden">
          {/* Flowing Ribbon Background Lines */}
          <div className="absolute left-0 right-0 top-0 bottom-0 pointer-events-none overflow-hidden">
            <svg className="absolute w-full h-full" viewBox="0 0 1440 3000" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="ribbon1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
                  <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
                </linearGradient>
                <linearGradient id="ribbon2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.15" />
                  <stop offset="50%" stopColor="hsl(var(--secondary))" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.15" />
                </linearGradient>
              </defs>
              
              {/* First flowing ribbon */}
              <path
                d="M -200,100 Q 200,50 400,150 T 800,200 T 1200,100 T 1600,200 L 1600,350 Q 1200,250 800,350 T 400,300 T -200,250 Z"
                fill="url(#ribbon1)"
              />
              
              {/* Second flowing ribbon */}
              <path
                d="M -200,600 Q 200,550 600,650 T 1000,700 T 1400,600 T 1800,700 L 1800,850 Q 1400,750 1000,850 T 600,800 T -200,750 Z"
                fill="url(#ribbon2)"
              />
              
              {/* Third flowing ribbon */}
              <path
                d="M -200,1100 Q 300,1050 600,1150 T 1000,1200 T 1400,1100 T 1800,1200 L 1800,1350 Q 1400,1250 1000,1350 T 600,1300 T -200,1250 Z"
                fill="url(#ribbon1)"
              />
              
              {/* Fourth flowing ribbon */}
              <path
                d="M -200,1600 Q 200,1550 600,1650 T 1000,1700 T 1400,1600 T 1800,1700 L 1800,1850 Q 1400,1750 1000,1850 T 600,1800 T -200,1750 Z"
                fill="url(#ribbon2)"
              />
              
              {/* Fifth flowing ribbon */}
              <path
                d="M -200,2100 Q 300,2050 600,2150 T 1000,2200 T 1400,2100 T 1800,2200 L 1800,2350 Q 1400,2250 1000,2350 T 600,2300 T -200,2250 Z"
                fill="url(#ribbon1)"
              />
              
              {/* Sixth flowing ribbon */}
              <path
                d="M -200,2600 Q 200,2550 600,2650 T 1000,2700 T 1400,2600 T 1800,2700 L 1800,2850 Q 1400,2750 1000,2850 T 600,2800 T -200,2750 Z"
                fill="url(#ribbon2)"
              />
            </svg>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="space-y-16 lg:space-y-24">
              {services.map((service, index) => {
                const Icon = service.icon;
                
                return (
                  <div
                    key={index}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/30 max-w-5xl mx-auto overflow-hidden">
                      {/* Image at Top */}
                      <div className="relative h-64 lg:h-80 overflow-hidden">
                        <div className="absolute -inset-1 bg-gradient-to-br from-primary/30 to-secondary/30 blur-xl opacity-50"></div>
                        <img 
                          src={service.image} 
                          alt={service.title}
                          className="relative w-full h-full object-cover"
                        />
                        {/* Badge overlaying bottom right */}
                        <div className="absolute bottom-3 right-3 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/50 flex flex-col items-center justify-center text-white shadow-lg">
                          <Icon className="w-6 h-6 mb-0.5" />
                          <span className="text-[8px] font-semibold uppercase tracking-wide">{service.category}</span>
                        </div>
                      </div>
                      
                      <CardContent className="p-8 lg:p-10">
                        {/* Title */}
                        <div className="mb-4">
                          <h2 className="text-3xl lg:text-4xl font-bold">{service.title}</h2>
                        </div>
                        
                        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                          {service.description}
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <Link to={`/book-appointment?service=${service.serviceValue}`} className="flex-1">
                            <Button variant="default" size="lg" className="w-full">
                              Book Appointment
                            </Button>
                          </Link>
                          <Link to={`/services/${service.serviceValue}`} className="flex-1">
                            <Button variant="outline" size="lg" className="w-full">
                              Learn More
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4">
            <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Take the first step towards better health. Book an appointment with our expert team today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/book-appointment">
                    <Button variant="hero" size="lg">
                      Book Appointment
                    </Button>
                  </Link>
                  <a href="tel:+15102790125">
                    <Button variant="outline" size="lg">
                      Call Us: (510) 279-0125
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
