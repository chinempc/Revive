import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "Information We Collect",
      content: "We collect information you provide directly to us, such as when you create an account, schedule an appointment, or communicate with us. This may include your name, email address, phone number, medical history, and other health-related information necessary to provide our services.",
    },
    {
      title: "How We Use Your Information",
      content: "We use the information we collect to provide, maintain, and improve our services, to communicate with you about appointments and treatments, to process payments, and to comply with legal obligations. We may also use your information to send you updates about our services, but you can opt out of marketing communications at any time.",
    },
    {
      title: "Information Sharing and Disclosure",
      content: "We do not sell your personal information. We may share your information with service providers who assist us in operating our business, with your healthcare providers as necessary for your treatment, or when required by law. All third parties are bound by confidentiality obligations.",
    },
    {
      title: "HIPAA Compliance",
      content: "As a healthcare provider, we comply with the Health Insurance Portability and Accountability Act (HIPAA). Your protected health information is handled in accordance with HIPAA regulations, and we maintain appropriate safeguards to protect the privacy and security of your health information.",
    },
    {
      title: "Data Security",
      content: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.",
    },
    {
      title: "Your Rights and Choices",
      content: "You have the right to access, correct, or delete your personal information. You may also request a copy of your health records or request restrictions on how we use your information. To exercise these rights, please contact us using the information provided below.",
    },
    {
      title: "Cookies and Tracking Technologies",
      content: "We use cookies and similar technologies to improve your experience on our website, analyze usage patterns, and deliver personalized content. You can control cookie settings through your browser preferences.",
    },
    {
      title: "Children's Privacy",
      content: "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children without parental consent. If you believe we have collected information from a child, please contact us immediately.",
    },
    {
      title: "Changes to This Policy",
      content: "We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the effective date. Your continued use of our services after such changes constitutes acceptance of the updated policy.",
    },
    {
      title: "Contact Us",
      content: "If you have questions about this privacy policy or our privacy practices, please contact us at: privacy@revivewellness.com or call (555) 123-4567.",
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
                Privacy Policy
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
                At REVIVE Wellness Clinic, we are committed to protecting your privacy and ensuring the security of your personal and health information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services or visit our website.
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

export default PrivacyPolicy;
