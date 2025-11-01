import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Scale, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import heroAthleticWomen from "@/assets/service-lifestyle.jpg";

const WeightLoss = () => {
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
                  <Scale className="w-8 h-8" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold">Medical Weight Loss</h1>
              </div>
              <p className="text-xl text-muted-foreground">
                Achieve your weight loss goals with medical supervision and proven strategies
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
                    Our medical weight loss program combines the latest advances in weight management with personalized care. 
                    Under the supervision of experienced healthcare professionals, we create a comprehensive plan tailored to 
                    your unique needs, lifestyle, and health goals.
                  </p>
                  <img 
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80" 
                    src={heroAthleticWomen}
                    alt="Medical Weight Loss" 
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">What's Included</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      "Comprehensive health assessment",
                      "Personalized nutrition plan",
                      "FDA-approved medication management",
                      "Regular progress monitoring",
                      "One-on-one coaching sessions",
                      "Body composition analysis",
                      "Metabolic testing",
                      "Lifestyle modification support"
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <span className="text-lg">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Approach */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Our Approach</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Medical Supervision</h3>
                      <p className="text-muted-foreground">
                        Every patient is evaluated and monitored by our medical team to ensure safe and effective weight loss.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Medication Management</h3>
                      <p className="text-muted-foreground">
                        When appropriate, we use FDA-approved medications like GLP-1 agonists to support your weight loss journey.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Sustainable Results</h3>
                      <p className="text-muted-foreground">
                        We focus on creating lasting lifestyle changes, not quick fixes, to help you maintain your results long-term.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="p-12 text-center">
                  <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Schedule a consultation to discuss your weight loss goals and create a personalized plan.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/book-appointment?service=weight-loss">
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

export default WeightLoss;
