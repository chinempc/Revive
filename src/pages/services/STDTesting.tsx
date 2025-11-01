import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TestTube2, Check, Shield } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const STDTesting = () => {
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
                  <TestTube2 className="w-8 h-8" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold">STD Testing & Treatment</h1>
              </div>
              <p className="text-xl text-muted-foreground">
                Confidential, judgment-free sexual health services in a professional environment
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Privacy Notice */}
              <Card className="border-primary/30 bg-primary/5">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Your Privacy is Our Priority</h3>
                      <p className="text-muted-foreground">
                        All testing and consultations are completely confidential. We provide a safe, non-judgmental 
                        environment where you can discuss your sexual health openly and honestly.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Overview */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-4">Comprehensive STD Services</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    We offer complete STD testing, diagnosis, and treatment services. Our experienced medical team 
                    provides compassionate care and education to help you maintain your sexual health and well-being.
                  </p>
                  <img 
                    src="https://images.unsplash.com/photo-1599557835469-4a97cdfd6391?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000" 
                    alt="STD Testing" 
                    className="w-full h-75 object-cover rounded-lg mb-6"
                  />
                </CardContent>
              </Card>

              {/* Available Tests */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Available Testing</h2>
                  <div className="space-y-4">
                    {[
                      { name: "HIV Testing", desc: "Rapid and laboratory-based HIV testing with counseling" },
                      { name: "Chlamydia & Gonorrhea", desc: "Urine and swab testing for common bacterial infections" },
                      { name: "Syphilis Screening", desc: "Blood test for syphilis detection and staging" },
                      { name: "Hepatitis Panel", desc: "Testing for Hepatitis A, B, and C" },
                      { name: "Herpes Testing", desc: "HSV-1 and HSV-2 antibody testing" },
                      { name: "HPV Screening", desc: "Testing for high-risk HPV strains" }
                    ].map((test, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-lg font-semibold">{test.name}</h3>
                          <p className="text-muted-foreground">{test.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Treatment Options */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Treatment & Support</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Immediate Treatment</h3>
                      <p className="text-muted-foreground">
                        Many STDs can be treated effectively with antibiotics or antiviral medications. We provide 
                        same-day treatment when appropriate.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Partner Notification</h3>
                      <p className="text-muted-foreground">
                        We can help with confidential partner notification services to prevent further transmission.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Prevention Education</h3>
                      <p className="text-muted-foreground">
                        Learn about safe practices, PrEP for HIV prevention, and vaccination options for HPV and Hepatitis B.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* When to Get Tested */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">When Should You Get Tested?</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      "After unprotected sex",
                      "Before a new relationship",
                      "If you have symptoms",
                      "Regular screening (annually)",
                      "After potential exposure",
                      "During pregnancy planning",
                      "If your partner tests positive",
                      "As part of wellness routine"
                    ].map((reason, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <span className="text-lg">{reason}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="p-12 text-center">
                  <h2 className="text-3xl font-bold mb-4">Take Control of Your Sexual Health</h2>
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Schedule a confidential consultation. Early detection and treatment are key to protecting yourself and others.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/book-appointment?service=std-testing">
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

export default STDTesting;
