import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Pill, Check, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const MedicationRefills = () => {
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
                  <Pill className="w-8 h-8" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold">Medication Refills</h1>
              </div>
              <p className="text-xl text-muted-foreground">
                Quick, convenient medication management for your ongoing wellness needs
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Quick Service Notice */}
              <Card className="border-primary/30 bg-primary/5">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <Clock className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Fast & Convenient Service</h3>
                      <p className="text-muted-foreground">
                        Most refill requests are processed within 24 hours. We'll send your prescription directly to your 
                        preferred pharmacy or provide convenient pickup options.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Overview */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-4">Medication Management Made Easy</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Never run out of your essential medications. Our streamlined refill process makes it simple to maintain 
                    your treatment regimen. We offer automatic refill reminders, electronic prescription services, and 
                    coordination with your preferred pharmacy.
                  </p>
                  <img 
                    src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1200&q=80" 
                    alt="Medication Refills" 
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                </CardContent>
              </Card>

              {/* Services */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Our Medication Services</h2>
                  <div className="space-y-4">
                    {[
                      { name: "Prescription Refills", desc: "Quick refills for existing medications" },
                      { name: "Automatic Reminders", desc: "Never forget to refill with our reminder system" },
                      { name: "Medication Reviews", desc: "Regular check-ins to ensure optimal treatment" },
                      { name: "Dosage Adjustments", desc: "Fine-tune your medication as needed" },
                      { name: "Alternative Options", desc: "Discuss generic or alternative medications" },
                      { name: "Pharmacy Coordination", desc: "We work directly with your chosen pharmacy" }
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

              {/* Common Medications */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Commonly Refilled Medications</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      "Blood pressure medications",
                      "Diabetes management",
                      "Cholesterol medications",
                      "Thyroid medications",
                      "Hormone replacement therapy",
                      "Weight management medications",
                      "Chronic pain management",
                      "Mental health medications"
                    ].map((medication, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <span className="text-lg">{medication}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* How It Works */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">How Refills Work</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">1. Request Your Refill</h3>
                      <p className="text-muted-foreground">
                        Submit your refill request online, by phone, or through our patient portal.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">2. Quick Review</h3>
                      <p className="text-muted-foreground">
                        Our medical team reviews your request and confirms the prescription details.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">3. Pharmacy Delivery</h3>
                      <p className="text-muted-foreground">
                        We send the prescription directly to your pharmacy, and you'll be notified when it's ready.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="p-12 text-center">
                  <h2 className="text-3xl font-bold mb-4">Need a Refill?</h2>
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Request your medication refill today. It's quick, easy, and ensures you never miss a dose.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/book-appointment?service=medication">
                      <Button size="lg" variant="default">
                        Request Refill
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

export default MedicationRefills;
