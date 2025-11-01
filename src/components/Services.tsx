import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scale, Apple, Pill, Stethoscope, TestTube2, Droplets } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Scale,
    title: "Medical Weight Loss",
    description: "Personalized weight loss programs with medical supervision. Evidence-based treatments tailored to your unique metabolism and health goals.",
    serviceValue: "weight-loss",
  },
  {
    icon: Apple,
    title: "Nutrition Counseling",
    description: "Expert nutritional guidance to fuel your transformation. Custom meal plans and ongoing support from certified nutritionists.",
    serviceValue: "nutrition",
  },
  {
    icon: Pill,
    title: "Medication Refills",
    description: "Convenient medication management and refills for your ongoing wellness needs. Stay on track with your health regimen.",
    serviceValue: "medication",
  },
  {
    icon: Stethoscope,
    title: "Health Physicals",
    description: "Comprehensive health examinations and preventive care. Stay ahead of health concerns with thorough annual physicals.",
    serviceValue: "physical",
  },
  {
    icon: TestTube2,
    title: "STD Testing & Treatment",
    description: "Confidential testing and treatment services. Professional care in a private, judgment-free environment.",
    serviceValue: "std-testing",
  },
  {
    icon: Droplets,
    title: "IV Fluids Hydration",
    description: "Rapid rehydration and nutrient therapy. Boost energy, enhance immunity, and recover faster with customized IV treatments.",
    serviceValue: "iv-therapy",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Services We Offer</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive wellness solutions designed to help you achieve your health goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="mb-4 w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <CardDescription className="text-base mb-4 flex-1">{service.description}</CardDescription>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link to={`/book-appointment?service=${service.serviceValue}`} className="flex-1 min-w-0">
                      <Button size="lg" className="w-full text-sm sm:text-base whitespace-normal sm:whitespace-nowrap">Book Appointment</Button>
                    </Link>
                    <Link to={`/services/${service.serviceValue}`} className="flex-1 min-w-0">
                      <Button size="lg" variant="outline" className="w-full text-sm sm:text-base whitespace-normal sm:whitespace-nowrap">Learn More</Button>
                    </Link>
                  </div>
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
