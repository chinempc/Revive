import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const TermsOfService = () => {
  const sections = [
    {
      title: "Acceptance of Terms",
      content: "By accessing or using REVIVE Wellness Clinic's services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.",
    },
    {
      title: "Medical Disclaimer",
      content: "The information and services provided by REVIVE Wellness Clinic are for general informational and educational purposes only. They are not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.",
    },
    {
      title: "Patient Responsibilities",
      content: "As a patient, you are responsible for providing accurate and complete information about your health history, current medications, and any other relevant medical information. You agree to follow the treatment plans prescribed by our healthcare providers and to attend scheduled appointments or provide adequate notice of cancellation.",
    },
    {
      title: "Appointments and Cancellations",
      content: "We require at least 24 hours notice for appointment cancellations or rescheduling. Failure to provide adequate notice or missing an appointment without notification may result in a cancellation fee. We reserve the right to refuse service to patients who repeatedly miss appointments without notice.",
    },
    {
      title: "Payment and Billing",
      content: "Payment is due at the time of service unless other arrangements have been made in advance. We accept various forms of payment including cash, credit cards, and health savings accounts. You are responsible for understanding your insurance coverage and any out-of-pocket costs associated with your treatment.",
    },
    {
      title: "Confidentiality and Privacy",
      content: "We are committed to protecting your privacy in accordance with HIPAA regulations and our Privacy Policy. Your health information will only be shared with your consent or as required by law. Please review our Privacy Policy for more detailed information about how we handle your data.",
    },
    {
      title: "Intellectual Property",
      content: "All content on our website, including text, graphics, logos, images, and software, is the property of REVIVE Wellness Clinic and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works from our content without express written permission.",
    },
    {
      title: "Limitation of Liability",
      content: "REVIVE Wellness Clinic and its healthcare providers shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our services. Our liability is limited to the amount you paid for the specific service in question.",
    },
    {
      title: "Governing Law",
      content: "These Terms of Service shall be governed by and construed in accordance with the laws of the state in which our clinic is located, without regard to its conflict of law provisions. Any disputes arising from these terms shall be resolved in the courts of that jurisdiction.",
    },
    {
      title: "Changes to Terms",
      content: "We reserve the right to modify these Terms of Service at any time. We will notify you of any material changes by posting the new terms on our website and updating the effective date. Your continued use of our services after such changes constitutes acceptance of the modified terms.",
    },
    {
      title: "Contact Information",
      content: "If you have any questions about these Terms of Service, please contact us at: legal@revivewellness.com or call (555) 123-4567.",
    },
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
                Terms of Service
              </h1>
              <p className="text-xl sm:text-2xl max-w-3xl mx-auto opacity-90">
                Last Updated: October 6, 2025
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-12">
                Welcome to REVIVE Wellness Clinic. These Terms of Service govern your use of our services and website. By using our services, you acknowledge that you have read, understood, and agree to be bound by these terms.
              </p>

              <div className="space-y-12">
                {sections.map((section, index) => (
                  <div key={index}>
                    <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                  </div>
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

export default TermsOfService;
