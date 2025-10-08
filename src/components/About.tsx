import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const About = () => {
  const benefits = [
    "Personalized treatment plans tailored to your needs",
    "Medical supervision throughout your journey",
    "Proven weight loss and wellness solutions",
    "Ongoing support and accountability",
    "State-of-the-art treatments and therapies",
    "Nationwide telemedicine services available",
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
              Your Partner in <br />
              <span className="bg-gradient-accent bg-clip-text text-transparent">
                Health & Wellness
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground">
              At REVIVE, we're committed to providing personalized care that helps you reach 
              and maintain your health goals. Our comprehensive approach combines medical 
              expertise, innovative treatments, and ongoing support.
            </p>

            <p className="text-lg text-muted-foreground">
              Whether you're looking to lose weight, improve your overall wellness, or optimize 
              your health through advanced therapies, we're here to guide you every step of the way.
            </p>

            <div className="space-y-3 pt-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Button for desktop - below checklist */}
            <div className="hidden lg:flex justify-center lg:justify-start pt-4">
              <Button variant="accent" size="lg" className="text-lg px-8 py-6 h-auto">
                Start Your Journey
              </Button>
            </div>
          </div>

          {/* Stats / Highlights */}
          <div className="space-y-6">
            {/* Button for mobile/tablet - above stats */}
            <div className="flex lg:hidden justify-center">
              <Button variant="accent" size="lg" className="text-lg px-8 py-6 h-auto">
                Start Your Journey
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-primary p-6 sm:p-8 rounded-2xl text-white shadow-soft">
              <div className="text-4xl sm:text-5xl font-bold mb-2">1000+</div>
              <div className="text-base sm:text-lg opacity-90">Happy Clients</div>
            </div>
            <div className="bg-gradient-accent p-6 sm:p-8 rounded-2xl text-white shadow-soft">
              <div className="text-4xl sm:text-5xl font-bold mb-2">95%</div>
              <div className="text-base sm:text-lg opacity-90">Success Rate</div>
            </div>
            <div className="bg-secondary p-6 sm:p-8 rounded-2xl text-white shadow-soft">
              <div className="text-4xl sm:text-5xl font-bold mb-2">15+</div>
              <div className="text-base sm:text-lg opacity-90">Years Experience</div>
            </div>
            <div className="bg-primary p-6 sm:p-8 rounded-2xl text-white shadow-soft">
              <div className="text-4xl sm:text-5xl font-bold mb-2">50+</div>
              <div className="text-base sm:text-lg opacity-90">Treatment Options</div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
