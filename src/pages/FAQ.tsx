import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
  import { Card, CardContent } from "@/components/ui/card";
  import Header from "@/components/Header";
  import Footer from "@/components/Footer";
  import { Phone } from "lucide-react";
  
  const FAQ = () => {
    const faqs = [
      {
        question: "What is medical weight loss?",
        answer: "Medical weight loss is a physician-supervised program that uses evidence-based treatments including prescription medications, nutritional counseling, and lifestyle modifications to help you achieve sustainable weight loss. Our approach is personalized to your unique health needs and goals.",
      },
      {
        question: "Do you accept insurance?",
        answer: "We accept most major insurance plans. Coverage varies by plan and service. We recommend calling your insurance provider or our office to verify your specific coverage before your first visit. We also offer self-pay options for those without insurance.",
      },
      {
        question: "How do I schedule an appointment?",
        answer: "You can schedule an appointment by calling our office at (555) 123-4567, using the 'Book Appointment' button on our website, or visiting us in person. We typically have same-week availability for new patients.",
      },
      {
        question: "What should I bring to my first appointment?",
        answer: "Please bring a valid photo ID, your insurance card (if applicable), a list of current medications, and any relevant medical records from previous healthcare providers. Arriving 15 minutes early to complete paperwork is appreciated.",
      },
      {
        question: "How long are appointments?",
        answer: "Initial consultations typically last 45-60 minutes, while follow-up appointments are usually 20-30 minutes. IV hydration sessions take approximately 30-45 minutes depending on the treatment.",
      },
      {
        question: "What types of IV hydration therapy do you offer?",
        answer: "We offer a variety of IV hydration therapies including basic hydration, immune boost, energy boost, beauty and wellness blends, and athletic recovery formulas. Each treatment is customized with vitamins and minerals based on your specific needs.",
      },
      {
        question: "Do I need a prescription for medication refills?",
        answer: "For established patients with ongoing prescriptions, we can often process refills during a brief appointment or consultation. New medications or significant changes to your treatment plan will require a full appointment with one of our providers.",
      },
      {
        question: "What STD testing services do you provide?",
        answer: "We offer comprehensive STD testing including HIV, chlamydia, gonorrhea, syphilis, herpes, and hepatitis screening. Testing is confidential and results are typically available within 3-5 business days. We also provide treatment for positive results.",
      },
      {
        question: "How quickly can I get test results?",
        answer: "Most lab results are available within 3-5 business days. Rapid tests, when available, can provide results the same day. We will contact you with your results via your preferred method of communication (phone, email, or patient portal).",
      },
      {
        question: "What is included in a health physical?",
        answer: "Our comprehensive health physicals include a full medical history review, physical examination, vital signs assessment, age-appropriate screenings, and lab work as needed. We also provide health counseling and wellness recommendations based on your results.",
      },
      {
        question: "Can I bring a family member to my appointment?",
        answer: "Yes, you're welcome to bring a family member or friend to your appointment for support. Please note that we will need your verbal consent to discuss your medical information in front of others, in accordance with HIPAA privacy regulations.",
      },
      {
        question: "What is your cancellation policy?",
        answer: "We require at least 24 hours notice for appointment cancellations or rescheduling. Late cancellations or no-shows may be subject to a fee. We understand emergencies happen, so please call us as soon as possible if you need to cancel.",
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
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
                <p className="text-xl text-muted-foreground">
                  Find answers to common questions about our services, appointments, and policies.
                </p>
              </div>
            </div>
          </section>
  
          {/* FAQ Accordion */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto animate-fade-in-up">
                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`item-${index}`}
                      className="border rounded-lg px-6 bg-card hover:shadow-md transition-shadow"
                    >
                      <AccordionTrigger className="text-left font-semibold hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>
  
          {/* CTA Section */}
          <section className="py-16 bg-gradient-to-b from-background to-primary/5">
            <div className="container mx-auto px-4">
              <Card className="max-w-2xl mx-auto text-center animate-fade-in">
                <CardContent className="p-8">
                  <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Can't find the answer you're looking for? Our friendly staff is here to help. Give us a call and we'll be happy to answer any questions you may have about our services.
                  </p>
                  <div className="space-y-4">
                    <a href="tel:5105138681" className="inline-block">
                      <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-semibold transition-colors">
                        Call (510) 513-8681
                      </button>
                    </a>
                    <p className="text-sm text-muted-foreground">
                      Monday - Friday: 8:00 AM - 6:00 PM
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  };
  
  export default FAQ;
  