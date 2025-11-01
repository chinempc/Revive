import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Stethoscope, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const HealthPhysical = () => {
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
                  <Stethoscope className="w-8 h-8" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold">Health Physicals</h1>
              </div>
              <p className="text-xl text-muted-foreground">
                Comprehensive health examinations to keep you at your best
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
                  <h2 className="text-3xl font-bold mb-4">Examination Overview</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Regular health physicals are essential for maintaining optimal health and catching potential issues early. 
                    Our comprehensive examinations provide a thorough assessment of your current health status and create a 
                    roadmap for your wellness journey.
                  </p>
                  <img 
                    src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=1200&q=80" 
                    alt="Health Physical" 
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                </CardContent>
              </Card>

              {/* Types of Physicals */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Types of Physical Exams</h2>
                  <div className="space-y-4">
                    {[
                      { name: "Annual Wellness Exam", desc: "Comprehensive yearly checkup for preventive care" },
                      { name: "Sports Physical", desc: "Pre-participation examinations for athletes" },
                      { name: "Employment Physical", desc: "Pre-employment and workplace health screenings" },
                      { name: "DOT Physical", desc: "Department of Transportation medical examinations" },
                      { name: "School Physical", desc: "Required health examinations for students" },
                      { name: "Immigration Physical", desc: "Medical exams for immigration requirements" }
                    ].map((physical, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-lg font-semibold">{physical.name}</h3>
                          <p className="text-muted-foreground">{physical.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Comprehensive Assessment</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      "Vital signs measurement",
                      "Medical history review",
                      "Physical examination",
                      "Vision and hearing tests",
                      "Blood pressure screening",
                      "Laboratory tests",
                      "Vaccination updates",
                      "Health counseling"
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <span className="text-lg">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Why Regular Physicals */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Why Regular Physicals Matter</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Early Detection</h3>
                      <p className="text-muted-foreground">
                        Identify health concerns before they become serious problems, improving treatment outcomes.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Preventive Care</h3>
                      <p className="text-muted-foreground">
                        Stay up-to-date with screenings and vaccinations to prevent illness and maintain optimal health.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Health Monitoring</h3>
                      <p className="text-muted-foreground">
                        Track your health metrics over time and make informed decisions about your wellness.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="p-12 text-center">
                  <h2 className="text-3xl font-bold mb-4">Schedule Your Physical Today</h2>
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Don't wait for symptoms. Take a proactive approach to your health with a comprehensive physical exam.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/book-appointment?service=physical">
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

export default HealthPhysical;
