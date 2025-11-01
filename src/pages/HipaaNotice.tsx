import Header from "@/components/Header";
import Footer from "@/components/Footer";

const HipaaNotice = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <div className="container mx-auto px-4 py-16 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">HIPAA Notice of Privacy Practices</h1>
          <p className="text-muted-foreground mb-8">Effective Date: October 17, 2025</p>

          <div className="prose prose-lg max-w-none">
            <p className="mb-6 font-semibold">
              THIS NOTICE DESCRIBES HOW MEDICAL INFORMATION ABOUT YOU MAY BE USED AND DISCLOSED AND HOW YOU CAN GET ACCESS TO THIS INFORMATION. PLEASE REVIEW IT CAREFULLY.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Our Commitment to Your Privacy</h2>
            <p className="mb-6">
              Spring Life Health & Wellness is committed to protecting the privacy of your protected health information (PHI). This Notice of Privacy Practices describes how we may use and disclose your PHI to carry out treatment, payment, or healthcare operations and for other purposes permitted or required by law. It also describes your rights regarding your health information.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">How We May Use and Disclose Your Health Information</h2>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">For Treatment</h3>
            <p className="mb-6">
              We may use and disclose your PHI to provide, coordinate, or manage your healthcare and related services. This includes consultation with other healthcare providers regarding your treatment and referral to other providers for services we do not provide.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">For Payment</h3>
            <p className="mb-6">
              We may use and disclose your PHI to bill and collect payment for services provided. This includes communicating with your health insurance company to obtain pre-authorization for treatment or to determine coverage for services.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">For Healthcare Operations</h3>
            <p className="mb-6">
              We may use and disclose your PHI for our healthcare operations, which include quality assessment and improvement activities, reviewing the competence of healthcare professionals, conducting training programs, and business planning and development.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Appointment Reminders</h3>
            <p className="mb-6">
              We may contact you to provide appointment reminders or information about treatment alternatives or other health-related benefits and services that may be of interest to you.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Business Associates</h3>
            <p className="mb-6">
              We may disclose your PHI to third-party service providers (business associates) who perform services on our behalf. These business associates are required by contract to safeguard your PHI.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Uses and Disclosures That Require Your Authorization</h2>
            <p className="mb-4">The following uses and disclosures require your written authorization:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Most uses and disclosures of psychotherapy notes</li>
              <li>Uses and disclosures for marketing purposes</li>
              <li>Disclosures that constitute a sale of PHI</li>
              <li>Other uses and disclosures not described in this notice</li>
            </ul>
            <p className="mb-6">
              You may revoke your authorization at any time by providing written notice, except to the extent that we have already acted in reliance on your authorization.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Uses and Disclosures That May Be Made Without Your Authorization</h2>
            <p className="mb-4">We may use or disclose your PHI without your authorization for the following purposes:</p>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">As Required by Law</h3>
            <p className="mb-6">
              We may disclose your PHI when required to do so by federal, state, or local law.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Public Health Activities</h3>
            <p className="mb-6">
              We may disclose your PHI to public health authorities for purposes such as preventing or controlling disease, injury, or disability, and reporting adverse events or product defects.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Victims of Abuse, Neglect, or Domestic Violence</h3>
            <p className="mb-6">
              We may disclose PHI to appropriate authorities if we reasonably believe you are a victim of abuse, neglect, or domestic violence.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Health Oversight Activities</h3>
            <p className="mb-6">
              We may disclose PHI to health oversight agencies for activities authorized by law, such as audits, investigations, and inspections.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Judicial and Administrative Proceedings</h3>
            <p className="mb-6">
              We may disclose PHI in response to a court order, subpoena, or other lawful process.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Law Enforcement</h3>
            <p className="mb-6">
              We may disclose PHI to law enforcement officials for purposes such as identifying or locating suspects, fugitives, material witnesses, or missing persons.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Serious Threat to Health or Safety</h3>
            <p className="mb-6">
              We may use or disclose PHI if we believe it is necessary to prevent or lessen a serious and imminent threat to the health or safety of a person or the public.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Your Rights Regarding Your Health Information</h2>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">Right to Access</h3>
            <p className="mb-6">
              You have the right to inspect and obtain a copy of your PHI maintained in our records. To request access, submit a written request to our Privacy Officer. We may charge a reasonable fee for copying and mailing costs.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Right to Amend</h3>
            <p className="mb-6">
              If you believe your PHI is incorrect or incomplete, you may request that we amend it. We may deny your request if the information was not created by us, is not part of our records, or is accurate and complete.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Right to an Accounting of Disclosures</h3>
            <p className="mb-6">
              You have the right to request an accounting of certain disclosures of your PHI made by us during the six years prior to your request. This does not include disclosures for treatment, payment, or healthcare operations.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Right to Request Restrictions</h3>
            <p className="mb-6">
              You have the right to request restrictions on certain uses and disclosures of your PHI. We are not required to agree to your request except in limited circumstances involving disclosures to health plans for payment or healthcare operations when you have paid out-of-pocket in full.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Right to Request Confidential Communications</h3>
            <p className="mb-6">
              You have the right to request that we communicate with you about your health information by alternative means or at alternative locations. We will accommodate reasonable requests.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Right to a Paper Copy of This Notice</h3>
            <p className="mb-6">
              You have the right to receive a paper copy of this Notice at any time, even if you have agreed to receive it electronically.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Right to be Notified of a Breach</h3>
            <p className="mb-6">
              You have the right to be notified if there is a breach of your unsecured PHI.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Changes to This Notice</h2>
            <p className="mb-6">
              We reserve the right to change this Notice at any time. The new notice will be effective for all PHI we maintain. We will post the current notice in our office and on our website, and will provide you with a copy upon request.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Complaints</h2>
            <p className="mb-6">
              If you believe your privacy rights have been violated, you may file a complaint with us or with the Secretary of the Department of Health and Human Services. To file a complaint with us, contact our Privacy Officer. You will not be retaliated against for filing a complaint.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Contact Information</h2>
            <p className="mb-4">
              For more information about this Notice or to exercise your rights, contact our Privacy Officer:
            </p>
            <p className="mb-2"><strong>Privacy Officer</strong></p>
            <p className="mb-2"><strong>Spring Life Health & Wellness</strong></p>
            <p className="mb-2">Email: springlifehealthwellness@gmail.com</p>
            <p className="mb-2">Phone: (510) 513-8681</p>
            <p>Address: 400 29th street suite 308 Oakland, CA 94609</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HipaaNotice;
