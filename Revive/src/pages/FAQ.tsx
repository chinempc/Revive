import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Phone } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "What services does REVIVE offer?",
      answer: "REVIVE offers comprehensive wellness services including medically supervised weight loss programs, IV therapy, peptide treatments, hormone optimization, nutritional counseling, and lifestyle medicine. We provide personalized treatment plans tailored to your specific health goals."
    },
    {
      question: "Do I need a referral to schedule an appointment?",
      answer: "No referral is necessary. You can schedule an appointment directly by calling our office or using our online booking system. We welcome new patients and offer initial consultations to discuss your health goals and determine the best treatment plan for you."
    },
    {
      question: "Does insurance cover your services?",
      answer: "Coverage varies by insurance provider and specific treatment. We accept most major insurance plans for medical consultations. Some wellness and aesthetic services may not be covered by insurance. Our team can verify your benefits and provide detailed cost information during your consultation."
    },
    {
      question: "How long does a typical appointment take?",
      answer: "Initial consultations typically last 60-90 minutes to ensure we thoroughly understand your health history and goals. Follow-up appointments are usually 30-45 minutes. Specific treatments like IV therapy may take 45-60 minutes depending on the protocol."
    },
    {
      question: "What should I bring to my first appointment?",
      answer: "Please bring a valid ID, insurance card (if applicable), list of current medications and supplements, recent lab results (if available), and a list of questions or concerns you'd like to discuss. Arrive 15 minutes early to complete any necessary paperwork."
    },
    {
      question: "Are virtual consultations available?",
      answer: "Yes! We offer telemedicine consultations for initial visits and follow-ups. Virtual visits are convenient for ongoing care, prescription management, and treatment monitoring. Some services require in-person visits for proper evaluation and treatment."
    },
    {
      question: "How quickly can I expect to see results?",
      answer: "Results vary depending on the treatment and individual factors. Some patients notice improvements in energy and well-being within the first few weeks. Weight loss and metabolic changes typically become evident within 4-8 weeks. We provide ongoing monitoring and adjust treatment plans to optimize your results."
    },
    {
      question: "What makes REVIVE different from other wellness clinics?",
      answer: "REVIVE combines medical expertise with personalized care. Our team includes board-certified physicians, registered nurses, and health coaches who work together to create comprehensive treatment plans. We use evidence-based therapies, provide ongoing support, and focus on sustainable lifestyle changes, not quick fixes."
    },
    {
      question: "Do you offer payment plans?",
      answer: "Yes, we understand that investing in your health is important. We offer flexible payment plans for many of our services. Our team can discuss payment options during your consultation to find a plan that works for your budget."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We require 24-hour notice for appointment cancellations or rescheduling. Late cancellations or no-shows may be subject to a fee. We understand emergencies happen - please contact us as soon as possible if you need to change your appointment."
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
                Frequently Asked Questions
              </h1>
              <p className="text-xl sm:text-2xl max-w-3xl mx-auto opacity-90">
                Find answers to common questions about our services
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                  <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-20 bg-gradient-accent">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center text-white">
              <Phone className="h-16 w-16 mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Still Have Questions?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Our friendly team is here to help. Give us a call and we'll be happy to answer 
                any questions you may have about our services, treatments, or scheduling.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="text-lg px-8 py-6 h-auto"
                  asChild
                >
                  <a href="tel:555-123-4567">
                    Call Us: (555) 123-4567
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-6 h-auto bg-white/10 border-white/30 text-white hover:bg-white/20"
                  asChild
                >
                  <a href="mailto:info@revivewellness.com">
                    Email Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
