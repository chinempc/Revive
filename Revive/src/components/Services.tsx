import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scale, Heart, Apple, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import weightlossImage from "@/assets/service-weightloss.jpg";
import wellnessImage from "@/assets/service-wellness.jpg";
import nutritionImage from "@/assets/service-nutrition.jpg";
import lifestyleImage from "@/assets/service-lifestyle.jpg";

const Services = () => {
  const services = [
    {
      icon: Scale,
      title: "Weight Loss Programs",
      description: "Personalized weight loss solutions tailored to your unique needs and goals. Medical supervision, proven results.",
      image: weightlossImage,
      serviceParam: "weightloss",
    },
    {
      icon: Heart,
      title: "Wellness Therapy",
      description: "Comprehensive wellness treatments including peptide therapy, hormone optimization, and regenerative medicine.",
      image: wellnessImage,
      serviceParam: "wellness",
    },
    {
      icon: Apple,
      title: "Nutrition Counseling",
      description: "Expert nutritional guidance to fuel your transformation. Custom meal plans and ongoing support.",
      image: nutritionImage,
      serviceParam: "nutrition",
    },
    {
      icon: Activity,
      title: "Lifestyle Coaching",
      description: "One-on-one coaching to help you build sustainable healthy habits and achieve lasting results.",
      image: lifestyleImage,
      serviceParam: "lifestyle",
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Services We Offer
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive wellness solutions designed to help you achieve your health and weight loss goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-bold transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
              >
                {service.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-primary opacity-20 group-hover:opacity-30 transition-opacity" />
                  </div>
                )}
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 flex flex-col flex-grow">
                  <CardDescription className="text-base flex-grow">
                    {service.description}
                  </CardDescription>
                  <Link to={`/book-appointment?service=${service.serviceParam}`} className="mt-auto">
                    <Button variant="outline" className="w-full">
                      Book Appointment
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
