import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import weightlossImage from "@/assets/service-weightloss.jpg";
import wellnessImage from "@/assets/service-wellness.jpg";
import nutritionImage from "@/assets/service-nutrition.jpg";
import lifestyleImage from "@/assets/service-lifestyle.jpg";

const ServiceDetail = () => {
  const { slug } = useParams();

  const services: Record<string, any> = {
    "weight-loss": {
      title: "Medical Weight Loss",
      subtitle: "Achieve Your Weight Goals with Medical Support",
      description: "Our medical weight loss program combines the latest in medical science with personalized care to help you achieve sustainable results.",
      image: weightlossImage,
      benefits: [
        "Personalized treatment plans tailored to your unique needs",
        "FDA-approved medications when appropriate",
        "Regular monitoring and progress tracking",
        "Nutritional counseling and meal planning",
        "Ongoing support from medical professionals",
        "Evidence-based approaches to weight management",
      ],
      details: [
        {
          title: "Initial Consultation",
          description: "Comprehensive health assessment including medical history, lifestyle evaluation, and goal setting.",
        },
        {
          title: "Customized Plan",
          description: "Receive a personalized weight loss strategy that may include medication, nutrition, and lifestyle modifications.",
        },
        {
          title: "Ongoing Support",
          description: "Regular check-ins, progress monitoring, and plan adjustments to ensure your success.",
        },
      ],
    },
    "wellness-therapy": {
      title: "IV Therapy & Wellness",
      subtitle: "Optimize Your Health from Within",
      description: "Our IV therapy treatments deliver essential nutrients directly to your bloodstream for maximum absorption and immediate benefits.",
      image: wellnessImage,
      benefits: [
        "Boost energy levels and reduce fatigue",
        "Enhance immune system function",
        "Improve hydration and athletic recovery",
        "Support detoxification processes",
        "Promote skin health and radiance",
        "Customized nutrient formulations",
      ],
      details: [
        {
          title: "Assessment",
          description: "Detailed health evaluation to determine your specific nutritional needs and wellness goals.",
        },
        {
          title: "Custom Formulation",
          description: "Personalized IV therapy blend designed to address your unique health requirements.",
        },
        {
          title: "Relaxing Treatment",
          description: "Comfortable therapy session in our wellness suite while you relax and rejuvenate.",
        },
      ],
    },
    "nutrition": {
      title: "Nutritional Counseling",
      subtitle: "Build Healthy Habits That Last",
      description: "Work with our registered dietitians to develop sustainable eating patterns that support your health and wellness goals.",
      image: nutritionImage,
      benefits: [
        "Personalized meal plans and recipes",
        "Education on balanced nutrition",
        "Strategies for dining out and social situations",
        "Support for specific dietary needs",
        "Practical grocery shopping guidance",
        "Long-term habit formation coaching",
      ],
      details: [
        {
          title: "Nutritional Assessment",
          description: "Comprehensive evaluation of your current eating habits, preferences, and nutritional status.",
        },
        {
          title: "Goal Setting",
          description: "Collaborative development of realistic, achievable nutrition goals aligned with your lifestyle.",
        },
        {
          title: "Ongoing Guidance",
          description: "Regular follow-ups to refine your plan, address challenges, and celebrate progress.",
        },
      ],
    },
    "coaching": {
      title: "Lifestyle Medicine",
      subtitle: "Transform Your Life Through Evidence-Based Practices",
      description: "Our lifestyle medicine approach addresses the root causes of chronic conditions through sustainable lifestyle changes.",
      image: lifestyleImage,
      benefits: [
        "Stress management techniques",
        "Sleep optimization strategies",
        "Exercise and movement guidance",
        "Mindfulness and mental wellness",
        "Behavioral change support",
        "Holistic health improvement",
      ],
      details: [
        {
          title: "Lifestyle Analysis",
          description: "In-depth review of your daily habits, stress levels, sleep patterns, and overall wellness.",
        },
        {
          title: "Personalized Program",
          description: "Customized lifestyle intervention plan focusing on sustainable, evidence-based changes.",
        },
        {
          title: "Continuous Support",
          description: "Regular coaching sessions to maintain motivation and adapt your plan as needed.",
        },
      ],
    },
  };

  const service = services[slug || ""];

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link to="/services">
            <Button>Back to Services</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-20 bg-gradient-primary overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Link to="/services" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Services
            </Link>
            <div className="max-w-4xl text-white">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                {service.title}
              </h1>
              <p className="text-xl sm:text-2xl opacity-90">
                {service.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 mb-20">
              {/* Image */}
              <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-soft">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Description & Benefits */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Overview</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">Benefits</h3>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link to={`/book-appointment?service=${slug === 'weight-loss' ? 'weightloss' : slug === 'wellness-therapy' ? 'wellness' : slug === 'coaching' ? 'lifestyle' : slug}`} className="flex-1">
                    <Button size="lg" className="w-full">
                      Book Appointment
                    </Button>
                  </Link>
                  <Link to="/contact" className="flex-1">
                    <Button variant="outline" size="lg" className="w-full">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* How It Works */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {service.details.map((detail: any, index: number) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="h-12 w-12 rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                        <span className="text-2xl font-bold text-white">{index + 1}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-3">{detail.title}</h3>
                      <p className="text-muted-foreground">{detail.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServiceDetail;
