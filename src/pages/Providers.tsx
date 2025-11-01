import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import sarahMitchell from "@/assets/provider-sarah-mitchell.jpg";
import jamesRodriguez from "@/assets/provider-james-rodriguez.jpg";
import lisaThompson from "@/assets/provider-lisa-thompson.jpg";

const Providers = () => {
  const providers = [
    {
      name: "Dr. Sarah Mitchell",
      title: "Medical Director",
      specializations: ["Family Medicine", "Weight Management", "Preventive Medicine"],
      background: "Dr. Mitchell is passionate about helping patients achieve sustainable weight loss and optimal health through evidence-based medical interventions and personalized nutrition plans. With an MD from Johns Hopkins University and 15+ years of experience, she brings expertise in preventive medicine and wellness.",
      image: sarahMitchell,
    },
    {
      name: "Dr. James Rodriguez",
      title: "Physician",
      specializations: ["Internal Medicine", "Metabolic Health", "Nutrition"],
      background: "Dr. Rodriguez specializes in treating metabolic conditions and helping patients optimize their health through comprehensive medical care and lifestyle modifications. He completed his MD at UCLA School of Medicine and has 12+ years of experience in metabolic disorders and nutrition.",
      image: jamesRodriguez,
    },
    {
      name: "Lisa Thompson, RN",
      title: "Nurse Practitioner",
      specializations: ["Nutrition Counseling", "IV Therapy", "Wellness"],
      background: "Lisa brings extensive experience in nutritional counseling and IV therapy, working closely with patients to develop personalized wellness plans that fit their lifestyle. She holds an MSN from Emory University and has 10+ years of experience in wellness and nutrition.",
      image: lisaThompson,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Providers</h1>
              <p className="text-xl text-muted-foreground">
                Our dedicated team of healthcare professionals is committed to helping you achieve your wellness goals.
              </p>
            </div>
          </div>
        </section>

        {/* Providers List */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="space-y-8">
              {providers.map((provider, index) => (
                <Card key={index} className="overflow-hidden animate-fade-in-up hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-[300px_1fr] gap-0">
                      {/* Image Section */}
                      <div className="bg-muted">
                        <img 
                          src={provider.image} 
                          alt={`${provider.name} - ${provider.title}`}
                          className="w-full h-full object-cover aspect-square"
                        />
                      </div>
                      
                      {/* Content Section */}
                      <div className="p-8 space-y-6">
                        <div>
                          <h2 className="text-3xl font-bold mb-2">{provider.name}</h2>
                          <p className="text-primary text-lg font-semibold">{provider.title}</p>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold mb-3">Specializations</h3>
                          <div className="flex flex-wrap gap-2">
                            {provider.specializations.map((spec, i) => (
                              <Badge 
                                key={i} 
                                variant="default"
                                className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-1.5 text-sm"
                              >
                                {spec}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold mb-3">Background</h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {provider.background}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <Card className="max-w-2xl mx-auto text-center animate-fade-in border-primary/20">
              <CardContent className="p-10">
                <h2 className="text-3xl font-bold mb-4">Ready to Start Your Wellness Journey?</h2>
                <p className="text-muted-foreground mb-6 text-lg">
                  Schedule an appointment with one of our experienced providers today.
                </p>
                <a href="/book-appointment" className="inline-block">
                  <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-semibold transition-colors shadow-md">
                    Book Appointment
                  </button>
                </a>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Providers;
