import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <div className="container mx-auto px-4 py-16 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">Last Updated: October 17, 2025</p>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mt-8 mb-4">Agreement to Terms</h2>
            <p className="mb-6">
              By accessing and using the services of Spring Life Health & Wellness ("we," "our," or "us"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services or website.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Healthcare Services</h2>
            <h3 className="text-xl font-semibold mt-6 mb-3">Professional Relationship</h3>
            <p className="mb-6">
              Our healthcare services create a professional relationship between you and our licensed healthcare providers. This relationship is subject to applicable healthcare laws, regulations, and professional standards of care.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Scope of Services</h3>
            <p className="mb-4">We provide the following healthcare services:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Medical weight loss programs</li>
              <li>Nutrition counseling</li>
              <li>Medication management and refills</li>
              <li>Health physicals and preventive care</li>
              <li>STD testing and treatment</li>
              <li>IV hydration therapy</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Patient Responsibilities</h2>
            <p className="mb-4">As a patient, you agree to:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Provide accurate and complete health information</li>
              <li>Inform us of any changes to your medical history or current medications</li>
              <li>Follow treatment plans as prescribed by your healthcare provider</li>
              <li>Keep scheduled appointments or provide adequate notice of cancellation</li>
              <li>Pay for services rendered according to our payment policies</li>
              <li>Treat our staff and facilities with respect</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Appointments and Cancellations</h2>
            <h3 className="text-xl font-semibold mt-6 mb-3">Scheduling</h3>
            <p className="mb-6">
              Appointments can be scheduled through our website, by phone, or in person. We will make reasonable efforts to accommodate your preferred appointment time, subject to provider availability.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Cancellation Policy</h3>
            <p className="mb-6">
              We require at least 24 hours notice for appointment cancellations or rescheduling. Late cancellations or no-shows may result in a cancellation fee. Repeated missed appointments may result in discharge from our practice.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Payment Terms</h2>
            <h3 className="text-xl font-semibold mt-6 mb-3">Fees and Payment</h3>
            <p className="mb-6">
              Payment is due at the time of service unless other arrangements have been made. We accept cash, credit cards, debit cards, and most insurance plans. You are responsible for any amounts not covered by your insurance.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Insurance</h3>
            <p className="mb-6">
              If you have insurance coverage, we will bill your insurance company as a courtesy. However, you are ultimately responsible for payment of all charges. You must provide current insurance information and notify us of any changes to your coverage.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Privacy and Confidentiality</h2>
            <p className="mb-6">
              We are committed to protecting your privacy and maintaining the confidentiality of your health information. Our privacy practices are detailed in our Privacy Policy and HIPAA Notice of Privacy Practices, which are incorporated into these Terms of Service.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Medical Records</h2>
            <p className="mb-6">
              You have the right to access your medical records in accordance with applicable law. Requests for medical records must be submitted in writing. We may charge reasonable fees for copying and transmitting records as permitted by law.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Telehealth Services</h2>
            <p className="mb-6">
              When applicable, we may offer telehealth services. By using telehealth services, you acknowledge that you understand the limitations of remote healthcare delivery and consent to receive care through electronic means.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Limitation of Liability</h2>
            <p className="mb-6">
              Our healthcare providers will exercise reasonable care and professional judgment in providing services. However, we cannot guarantee specific results or outcomes. To the fullest extent permitted by law, we are not liable for any indirect, incidental, or consequential damages arising from the use of our services.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Emergency Services</h2>
            <p className="mb-6">
              Our services are not intended for medical emergencies. In the event of a medical emergency, call 911 or go to the nearest emergency room immediately. Do not delay seeking emergency medical care because of any information or services provided by us.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Intellectual Property</h2>
            <p className="mb-6">
              All content on our website, including text, graphics, logos, images, and software, is the property of Spring Life Health & Wellness or our content suppliers and is protected by copyright and other intellectual property laws. You may not reproduce, modify, or distribute any content without our written permission.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Termination</h2>
            <p className="mb-6">
              We reserve the right to terminate our professional relationship with any patient who violates these Terms of Service, fails to comply with treatment plans, engages in abusive behavior toward staff, or for other reasonable cause. You may terminate the relationship at any time by providing written notice.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Governing Law</h2>
            <p className="mb-6">
              These Terms of Service are governed by the laws of the state in which our practice is located, without regard to conflict of law provisions. Any disputes arising from these terms or our services shall be resolved in the appropriate courts of that jurisdiction.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Changes to Terms</h2>
            <p className="mb-6">
              We reserve the right to modify these Terms of Service at any time. We will notify you of any material changes by posting the updated terms on our website. Your continued use of our services after such changes constitutes your acceptance of the new terms.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Contact Information</h2>
            <p className="mb-4">
              If you have questions about these Terms of Service, please contact us:
            </p>
            <p className="mb-2"><strong>Spring Life Health & Wellness</strong></p>
            <p className="mb-2">Email: springlifehealthwellness@gmail.com</p>
            <p className="mb-2">Phone: (510) 279-0125</p>
            <p>Address: 400 29th street suite 308 Oakland, CA 94609</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfService;
