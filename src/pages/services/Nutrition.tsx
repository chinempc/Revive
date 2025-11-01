import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Apple, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Nutrition = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-primary/10 via-background to-background relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(76,175,80,0.1),transparent_50%)]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto animate-fade-in">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-white shadow-lg">
                  <Apple className="w-8 h-8" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold">Nutrition Counseling</h1>
              </div>
              <p className="text-xl text-muted-foreground">
                Expert guidance to help you achieve optimal health through personalized nutrition
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Overview */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-4">Program Overview</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Our certified nutritionists provide evidence-based dietary guidance tailored to your individual needs, 
                    health goals, and lifestyle. Whether you're managing a chronic condition, optimizing athletic performance, 
                    or simply seeking to eat healthier, we create sustainable nutrition plans that work for you.
                  </p>
                  <img 
                    src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80" 
                    alt="Nutrition Counseling" 
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                </CardContent>
              </Card>

              {/* Services */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Our Services</h2>
                  <div className="space-y-4">
                    {[
                      { name: "Personalized Meal Planning", desc: "Custom meal plans designed for your goals and preferences" },
                      { name: "Weight Management", desc: "Nutritional strategies for healthy weight loss or gain" },
                      { name: "Sports Nutrition", desc: "Performance optimization for athletes and active individuals" },
                      { name: "Medical Nutrition Therapy", desc: "Specialized nutrition for diabetes, heart disease, and more" },
                      { name: "Food Sensitivity Testing", desc: "Identify and manage food sensitivities and allergies" },
                      { name: "Supplement Guidance", desc: "Evidence-based recommendations for nutritional supplements" }
                    ].map((service, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-lg font-semibold">{service.name}</h3>
                          <p className="text-muted-foreground">{service.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* What to Expect */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">What to Expect</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Initial Consultation</h3>
                      <p className="text-muted-foreground">
                        Comprehensive assessment of your health history, dietary habits, and goals to create a personalized plan.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Custom Nutrition Plan</h3>
                      <p className="text-muted-foreground">
                        Detailed meal guidelines, recipes, and shopping lists tailored to your lifestyle and preferences.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Ongoing Support</h3>
                      <p className="text-muted-foreground">
                        Regular follow-ups to track progress, adjust your plan, and provide continued guidance and motivation.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="p-12 text-center">
                  <h2 className="text-3xl font-bold mb-4">Start Your Nutrition Journey</h2>
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Schedule a consultation with our certified nutritionists and take the first step toward optimal health.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/book-appointment?service=nutrition">
                      <Button size="lg" variant="default">
                        Book Appointment
                      </Button>
                    </Link>
                    <Link to="/contact">
                      <Button size="lg" variant="outline">
                        Contact Us
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Nutrition;
