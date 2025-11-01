import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Droplets, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const IVTherapy = () => {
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
                  <Droplets className="w-8 h-8" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold">IV Therapy & Wellness</h1>
              </div>
              <p className="text-xl text-muted-foreground">
                Boost your energy, immunity, and overall wellness with customized IV nutrient therapy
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
                  <h2 className="text-3xl font-bold mb-4">Treatment Overview</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    IV therapy delivers essential vitamins, minerals, and nutrients directly into your bloodstream for 
                    maximum absorption and immediate benefits. Our medical-grade treatments are customized to address your 
                    specific health goals, from boosting immunity to enhancing athletic recovery.
                  </p>
                  <img 
                    src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1200&q=80" 
                    alt="IV Therapy" 
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                </CardContent>
              </Card>

              {/* Available Treatments */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Available IV Treatments</h2>
                  <div className="space-y-4">
                    {[
                      { name: "Energy Boost", desc: "Vitamin B complex and amino acids to combat fatigue" },
                      { name: "Immunity Support", desc: "High-dose vitamin C and zinc for immune system" },
                      { name: "Hydration Therapy", desc: "Electrolyte-rich formula for rapid rehydration" },
                      { name: "Athletic Recovery", desc: "Amino acids and nutrients for muscle recovery" },
                      { name: "Beauty & Anti-Aging", desc: "Glutathione and biotin for skin and hair health" },
                      { name: "Myers' Cocktail", desc: "Comprehensive nutrient blend for overall wellness" }
                    ].map((treatment, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-lg font-semibold">{treatment.name}</h3>
                          <p className="text-muted-foreground">{treatment.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Benefits */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Benefits of IV Therapy</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      "100% nutrient absorption",
                      "Immediate results",
                      "Increased energy levels",
                      "Enhanced immune function",
                      "Improved hydration",
                      "Faster recovery times",
                      "Better skin health",
                      "Reduced inflammation"
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <span className="text-lg">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="p-12 text-center">
                  <h2 className="text-3xl font-bold mb-4">Experience the Difference</h2>
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Schedule your IV therapy session and feel the benefits of optimal nutrient delivery.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/book-appointment?service=iv-therapy">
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

export default IVTherapy;
