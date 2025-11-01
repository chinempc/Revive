import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import caringConsultation from "@/assets/caring.jpg";

const features = [
  "Personalized treatment plans tailored to your needs",
  "Experienced healthcare professionals",
  "State-of-the-art medical facilities",
  "Compassionate, patient-centered care",
  "Convenient appointment scheduling",
  "Comprehensive wellness approach",
];

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Better Living Through <span className="text-primary">Better Health</span>
            </h2>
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
            <Button variant="hero" size="lg">
              Schedule a Consultation
            </Button>
          </div>

          <div className="relative animate-fade-in-up">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={caringConsultation} 
                alt="Caring healthcare provider consultation showing warm, patient-centered care"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border">
              <div className="text-4xl font-bold text-primary mb-1">5000+</div>
              <div className="text-sm text-muted-foreground">Happy Patients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
