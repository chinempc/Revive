import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Providers = () => {
  const providers = [
    {
      name: "Dr. Sarah Johnson, MD",
      role: "Medical Director",
      specializations: ["Weight Management", "Metabolic Health", "Preventive Medicine"],
      background: "Board-certified in Internal Medicine with over 15 years of experience in weight management and metabolic health. Dr. Johnson completed her residency at Johns Hopkins Hospital and fellowship in Obesity Medicine at Harvard Medical School.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop"
    },
    {
      name: "Dr. Michael Chen, DO",
      role: "Wellness Specialist",
      specializations: ["Lifestyle Medicine", "Nutrition", "Functional Medicine"],
      background: "Dr. Chen brings a holistic approach to patient care, combining traditional medicine with lifestyle interventions. He completed his doctorate at Michigan State University and has certifications in Lifestyle Medicine and Functional Medicine.",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop"
    },
    {
      name: "Dr. Aisha Patel, MD",
      role: "IV Therapy & Aesthetics",
      specializations: ["IV Therapy", "Aesthetic Medicine", "Anti-Aging"],
      background: "Specializing in innovative wellness therapies and aesthetic treatments. Dr. Patel completed her medical degree at Stanford University and advanced training in aesthetic medicine and IV therapy protocols.",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop"
    },
    {
      name: "Jennifer Martinez, RN, BSN",
      role: "Patient Care Coordinator",
      specializations: ["Patient Education", "Treatment Planning", "Nutritional Counseling"],
      background: "With 10 years of nursing experience in weight management and wellness, Jennifer ensures every patient receives personalized attention and support throughout their journey. She holds certifications in nutritional counseling and health coaching.",
      image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Meet Our Expert Team
              </h1>
              <p className="text-xl sm:text-2xl max-w-3xl mx-auto opacity-90">
                Dedicated professionals committed to your health and wellness journey
              </p>
            </div>
          </div>
        </section>

        {/* Providers Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {providers.map((provider, index) => (
                <Card key={index} className="overflow-hidden">
                  <div className="grid md:grid-cols-[300px,1fr] gap-6">
                    {/* Image */}
                    <div className="relative h-64 md:h-auto">
                      <img
                        src={provider.image}
                        alt={provider.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-8">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-3xl mb-2">{provider.name}</CardTitle>
                        <p className="text-xl text-primary font-semibold">{provider.role}</p>
                      </CardHeader>

                      <CardContent className="p-0 space-y-4">
                        <div>
                          <h3 className="font-semibold text-lg mb-2">Specializations</h3>
                          <div className="flex flex-wrap gap-2">
                            {provider.specializations.map((spec, idx) => (
                              <Badge key={idx} variant="secondary" className="text-sm">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold text-lg mb-2">Background</h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {provider.background}
                          </p>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Providers;
