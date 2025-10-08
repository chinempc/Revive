import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import weightlossImage from "@/assets/service-weightloss.jpg";
import wellnessImage from "@/assets/service-wellness.jpg";
import nutritionImage from "@/assets/service-nutrition.jpg";
import lifestyleImage from "@/assets/service-lifestyle.jpg";

const Services = () => {
  const services = [
    {
      title: "Medical Weight Loss",
      description: "Personalized weight loss programs supervised by medical professionals. We use proven methods including medication management, nutritional guidance, and ongoing support.",
      image: weightlossImage,
      slug: "weight-loss",
    },
    {
      title: "IV Therapy & Wellness",
      description: "Customized IV nutrient therapy to boost energy, enhance immunity, and optimize overall wellness. Our medical-grade treatments are tailored to your specific needs.",
      image: wellnessImage,
      slug: "wellness-therapy",
    },
    {
      title: "Nutritional Counseling",
      description: "Expert guidance on creating sustainable eating habits that support your health goals. Our registered dietitians provide personalized meal plans and ongoing support.",
      image: nutritionImage,
      slug: "nutrition",
    },
    {
      title: "Lifestyle Medicine",
      description: "Comprehensive approach to health through evidence-based lifestyle interventions including stress management, sleep optimization, and exercise guidance.",
      image: lifestyleImage,
      slug: "coaching",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Our Services
              </h1>
              <p className="text-xl sm:text-2xl max-w-3xl mx-auto opacity-90">
                Comprehensive wellness solutions tailored to your unique needs
              </p>
            </div>
          </div>
        </section>

        {/* Services Section with Connecting Line */}
        <section className="py-20 bg-background relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Decorative Curved Line - Desktop Only */}
            <svg 
              className="absolute left-0 top-0 w-full h-full pointer-events-none hidden lg:block opacity-20" 
              viewBox="0 0 1200 2000" 
              preserveAspectRatio="none"
            >
              <path 
                d="M 100 200 Q 800 400 200 700 T 100 1200 Q 900 1400 100 1800" 
                fill="none" 
                stroke="url(#gradient)" 
                strokeWidth="80"
                className="animate-fade-in"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" className="[stop-color:hsl(var(--primary))]" />
                  <stop offset="50%" className="[stop-color:hsl(var(--secondary))]" />
                  <stop offset="100%" className="[stop-color:hsl(var(--accent))]" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative space-y-16">
              {services.map((service, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div key={index} className="relative">
                    {/* Mobile/Tablet: Image floated with text wrapping */}
                    <div className="lg:hidden overflow-auto">
                      <div className={`${isEven ? 'float-left mr-4' : 'float-right ml-4'} w-40 sm:w-56 mb-4`}>
                        <div className="relative rounded-lg overflow-hidden shadow-soft">
                          <img 
                            src={service.image} 
                            alt={service.title}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                      </div>
                      <div className="text-sm font-semibold text-primary mb-2">
                        {service.title.split(' ')[0]}
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold mb-4">{service.title}</h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <div className="clear-both pt-4 flex flex-col sm:flex-row gap-3">
                        <Link to={`/book-appointment?service=${service.slug === 'weight-loss' ? 'weightloss' : service.slug === 'wellness-therapy' ? 'wellness' : service.slug === 'coaching' ? 'lifestyle' : service.slug}`} className="flex-1">
                          <Button variant="default" className="w-full">
                            Book Appointment
                          </Button>
                        </Link>
                        <Link to={`/services/${service.slug}`} className="flex-1">
                          <Button variant="outline" className="w-full">
                            Learn More
                          </Button>
                        </Link>
                      </div>
                    </div>

                    {/* Desktop: Side by side layout */}
                    <div className={`hidden lg:flex ${isEven ? 'flex-row' : 'flex-row-reverse'} gap-8 items-center`}>
                      {/* Image */}
                      <div className="w-1/2">
                        <div className="relative h-80 rounded-2xl overflow-hidden shadow-soft">
                          <img 
                            src={service.image} 
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-primary opacity-10" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="w-1/2">
                        <Card className="border-2">
                          <CardHeader>
                            <div className="h-16 w-16 rounded-full bg-gradient-primary flex items-center justify-center mb-4 shadow-soft">
                              <div className="h-8 w-8 rounded-full bg-white" />
                            </div>
                            <div className="text-sm font-semibold text-primary mb-2">
                              {service.title.split(' ')[0]}
                            </div>
                            <CardTitle className="text-3xl mb-4">{service.title}</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <CardDescription className="text-base leading-relaxed">
                              {service.description}
                            </CardDescription>
                            <div className="flex gap-4">
                              <Link to={`/book-appointment?service=${service.slug === 'weight-loss' ? 'weightloss' : service.slug === 'wellness-therapy' ? 'wellness' : service.slug === 'coaching' ? 'lifestyle' : service.slug}`} className="flex-1">
                                <Button variant="default" className="w-full">
                                  Book Appointment
                                </Button>
                              </Link>
                              <Link to={`/services/${service.slug}`} className="flex-1">
                                <Button variant="outline" className="w-full">
                                  Learn More
                                </Button>
                              </Link>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
