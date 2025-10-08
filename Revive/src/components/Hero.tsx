import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-athletic-women.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Hero Image Overlay */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src={heroImage} 
          alt="Three fit athletic women in gym attire representing wellness and fitness" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Your Journey, <br />
            <span className="text-white/90">YOUR WAY.</span>
          </h1>
          
          <p className="text-xl sm:text-2xl lg:text-3xl text-white/95 font-medium">
            Experience Personalized Wellness at REVIVE
          </p>

          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Transform your life with our comprehensive weight loss and wellness programs. 
            Personalized care, proven results, and support every step of the way.
          </p>

          <div className="flex justify-center items-center pt-6">
            <Link to="/book-appointment">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6 h-auto">
                Book an Appointment
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
