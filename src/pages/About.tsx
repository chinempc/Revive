import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Heart, Users, Award, Target } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const features = [
  "Personalized treatment plans tailored to your needs",
  "Experienced healthcare professionals",
  "State-of-the-art medical facilities",
  "Compassionate, patient-centered care",
  "Convenient appointment scheduling",
  "Comprehensive wellness approach",
];

const values = [
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description: "Your health and wellbeing are at the heart of everything we do. We listen, understand, and create personalized treatment plans."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our diverse team of healthcare professionals brings decades of combined experience in wellness and preventive medicine."
  },
  {
    icon: Award,
    title: "Excellence in Service",
    description: "We maintain the highest standards of medical care and continuously update our practices with the latest research."
  },
  {
    icon: Target,
    title: "Results-Driven",
    description: "We focus on measurable outcomes and sustainable lifestyle changes that lead to lasting health improvements."
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Better Living Through <span className="text-primary">Better Health</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  At Spring Life Health & Wellness, we believe in empowering you to take control of your health journey. Our team of dedicated professionals combines cutting-edge medical expertise with personalized care to help you achieve lasting wellness.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Whether you're looking to lose weight, optimize your nutrition, or maintain your overall health, we're here to support you every step of the way with evidence-based treatments and compassionate care.
                </p>
                <div className="space-y-3 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link to="/book-appointment">
                  <Button variant="hero" size="lg">
                    Schedule a Consultation
                  </Button>
                </Link>
              </div>

              <div className="relative animate-fade-in-up">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8">
                  <div className="h-full rounded-xl bg-card flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="text-6xl font-bold text-primary mb-2">10+</div>
                      <div className="text-xl text-muted-foreground mb-8">Years of Excellence</div>
                      
                      <div className="text-6xl font-bold text-secondary mb-2">5000+</div>
                      <div className="text-xl text-muted-foreground mb-8">Happy Patients</div>
                      
                      <div className="text-6xl font-bold text-accent mb-2">95%</div>
                      <div className="text-xl text-muted-foreground">Success Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that guide our commitment to your wellness
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card 
                    key={index} 
                    className="text-center animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="pt-8 pb-8">
                      <div className="mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 animate-fade-in">
                <CardContent className="p-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Our Mission</h2>
                  <p className="text-lg text-center text-muted-foreground mb-6">
                    To provide accessible, compassionate, and comprehensive healthcare services that empower individuals to achieve and maintain optimal health and wellness throughout their lives.
                  </p>
                  <p className="text-lg text-center text-muted-foreground">
                    We strive to create lasting relationships with our patients, built on trust, respect, and a shared commitment to health excellence.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Wellness Journey?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join thousands of satisfied patients who have transformed their health with Spring Life
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/book-appointment">
                  <Button variant="hero" size="lg">
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/providers">
                  <Button variant="outline" size="lg">
                    Meet Our Team
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
