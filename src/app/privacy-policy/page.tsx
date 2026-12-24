import LegalPage, { type Point } from "@/components/legal/LegalPage";
import { CreditCard, HandCoins, MapPinOff, UserCheck } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Research Ustad collects, uses, stores and protects personal information.",
  alternates: { canonical: "/privacy-policy" },
};

const points: Point[] = [
  { icon: CreditCard, title: "Payment details", text: "Card and mobile banking credentials are generally processed by the payment provider, not by us.", section: "section-2" },
  { icon: MapPinOff, title: "No precise location", text: "We record basic device information and a masked network address, not where exactly you are.", section: "section-3" },
  { icon: HandCoins, title: "Not for sale", text: "We do not intend to sell personal information to third parties.", section: "section-7" },
  { icon: UserCheck, title: "You can ask", text: "Ask what we hold about you, have it corrected, or request deletion where the law allows.", section: "section-11" },
];

const sections = [
  { id: "section-1", name: "Introduction" },
  { id: "section-2", name: "Information We May Collect" },
  { id: "section-3", name: "Device and Network Information" },
  { id: "section-4", name: "How We Use Personal Information" },
  { id: "section-5", name: "Consent to Process Submitted Information" },
  { id: "section-6", name: "Cookies and Similar Technologies" },
  { id: "section-7", name: "How We Share Information" },
  { id: "section-8", name: "Third-Party Platforms and Services" },
  { id: "section-9", name: "Data Security" },
  { id: "section-10", name: "Data Retention" },
  { id: "section-11", name: "Your Choices and Requests" },
  { id: "section-12", name: "Privacy of Students and Applicants" },
  { id: "section-13", name: "International Data Processing" },
  { id: "section-14", name: "Changes to This Privacy Policy" },
  { id: "section-15", name: "Contact Regarding Privacy" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="This policy explains how Research Ustad collects, uses, stores, protects and processes personal information when you use our website, courses, applications and services."
      updated="5 November 2026"
      path="/privacy-policy"
      film="field-security"
      points={points}
      sections={sections}
    >
      <div className="mb-10 border-l-[3px] border-ru-gold bg-ru-mist px-6 py-5">
        <strong>Our commitment:</strong> Research Ustad respects the privacy
        of students, researchers, applicants, advisors, mentors, team members,
        and website visitors. We aim to collect only information that is
        reasonably necessary for legitimate educational, research,
        administrative, operational and security purposes.
      </div>

      <section>
        <h2 id="section-1">1. Introduction</h2>
        <p>
          This Privacy Policy describes how Research Ustad ("we", "our",
          or "us") handles personal information relating to individuals
          who visit our website, register for courses, apply for research
          opportunities, participate in mentorship, communicate with
          our team, or otherwise use our services.
        </p>
        <p>
          By using our website or submitting information through our
          forms and services, you acknowledge the processing practices
          described in this policy, subject to any consent required
          by applicable law.
        </p>
      </section>

      <section>
        <h2 id="section-2">2. Information We May Collect</h2>

        <h3>2.1 Personal and Contact Information</h3>
        <p>
          Depending on the service or application, we may collect:
        </p>
        <ul>
          <li>Full name and preferred name.</li>
          <li>Email address and phone number.</li>
          <li>Country, institution, university, or organization.</li>
          <li>Department, academic level and educational background.</li>
          <li>
            Information voluntarily provided in messages, forms,
            applications, or inquiries.
          </li>
        </ul>

        <h3>2.2 Course and Enrollment Information</h3>
        <p>
          For course registration and learning activities, we may
          process:
        </p>
        <ul>
          <li>Course name and enrollment details.</li>
          <li>Registration and attendance records.</li>
          <li>Learning progress and submitted assignments.</li>
          <li>Course-related communication and feedback.</li>
          <li>Certificate eligibility and verification information.</li>
        </ul>

        <h3>2.3 Research and Appointment Information</h3>
        <p>
          For research programmes, RA or Junior Researcher applications,
          Advisor or Mentor appointments and other organizational
          activities, we may collect:
        </p>
        <ul>
          <li>CVs, resumes, portfolios and academic profiles.</li>
          <li>Research interests, experience and qualifications.</li>
          <li>Application responses and interview-related information.</li>
          <li>
            Assignment, contribution, performance and appointment
            records where relevant.
          </li>
          <li>
            Research documents and collaboration-related information
            that you voluntarily provide or are authorized to access.
          </li>
        </ul>

        <h3>2.4 Payment and Transaction Information</h3>
        <p>
          When you make a payment, we may collect or receive transaction
          references, payment status, amount, payment date, course
          information and verification details.
        </p>
        <p>
          Card, banking, or mobile financial service credentials are
          generally processed by the relevant payment service provider.
          Research Ustad does not intend to collect or store your full
          payment credentials unless a specific service and lawful
          arrangement expressly requires it.
        </p>
      </section>

      <section>
        <h2 id="section-3">3. Device and Network Information</h2>
        <p>
          For enrollment support and security, we record basic
          device information, including device type, browser,
          operating system and a masked network address.
        </p>
        <p>
          We do not collect a precise location or
          unique hardware fingerprint.
        </p>
        <p>
          This information may be used to help verify enrollment
          activity, troubleshoot technical issues, protect accounts,
          investigate suspicious access and maintain the reliability
          of our services.
        </p>
        <p>
          A masked network address is not intended to identify your
          exact home or physical location. We do not use the information
          described in this section to create a unique hardware
          fingerprint.
        </p>
      </section>

      <section>
        <h2 id="section-4">4. How We Use Personal Information</h2>
        <p>
          We may use collected information for legitimate and disclosed
          purposes, including:
        </p>
        <ul>
          <li>Processing course registrations and applications.</li>
          <li>Verifying enrollment and payment transactions.</li>
          <li>Providing classes, mentorship and research-related services.</li>
          <li>Managing attendance, assignments and learning progress.</li>
          <li>Communicating schedules, notices and programme updates.</li>
          <li>Reviewing RA, Junior Researcher, Advisor and Mentor applications.</li>
          <li>Managing appointments and organizational responsibilities.</li>
          <li>Issuing and verifying eligible certificates or letters.</li>
          <li>Maintaining website, account and payment security.</li>
          <li>Responding to questions, complaints and support requests.</li>
          <li>Complying with applicable legal and regulatory obligations.</li>
          <li>Improving our educational and research services.</li>
        </ul>
      </section>

      <section>
        <h2 id="section-5">5. Consent to Process Submitted Information</h2>
        <p>
          When you submit information through a registration form,
          application, enrollment process, or other relevant form,
          you may be asked to confirm the following consent:
        </p>

        <div>
          <p className="font-semibold leading-8 text-[#0b2f63]">
            I consent to Research Ustad securely processing
            my submitted information for course enrollment,
            payment verification, learning communications,
            and related administrative purposes.
          </p>
        </div>

        <p>
          This consent is intended to cover the purposes stated above.
          Where a separate activity requires additional information
          or a different legal basis, Research Ustad may provide
          an additional notice or request separate consent.
        </p>
      </section>

      <section>
        <h2 id="section-6">6. Cookies and Similar Technologies</h2>
        <p>
          Our website or service providers may use cookies or similar
          technologies where necessary to support website functionality,
          maintain sessions, remember preferences, improve security,
          and understand basic website usage.
        </p>
        <p>
          You may be able to manage cookies through your browser
          settings. Disabling certain cookies may affect some website
          features or functionality.
        </p>
      </section>

      <section>
        <h2 id="section-7">7. How We Share Information</h2>
        <p>
          Research Ustad does not intend to sell personal information
          to third parties. We may share limited information where
          reasonably necessary for the purposes described in this
          policy, including with:
        </p>
        <ul>
          <li>
            Authorized Research Ustad administrators and team members
            who need the information to perform their responsibilities.
          </li>
          <li>
            Course instructors, Advisors, Mentors, or research
            supervisors where relevant to the service or programme.
          </li>
          <li>
            Payment gateway providers, banks and financial service
            providers for transaction processing and verification.
          </li>
          <li>
            Website hosting, cloud infrastructure, email, video
            conferencing and communication service providers.
          </li>
          <li>
            Legal, regulatory, or governmental authorities where
            disclosure is required or permitted by applicable law.
          </li>
        </ul>
        <p>
          We aim to limit shared information to what is reasonably
          necessary for the relevant purpose.
        </p>
      </section>

      <section>
        <h2 id="section-8">8. Third-Party Platforms and Services</h2>
        <p>
          Research Ustad may use third-party platforms for online
          classes, communication, hosting, payment processing,
          email delivery, or other operational needs.
        </p>
        <p>
          When you interact with those services, their own privacy
          policies and terms may also apply. Research Ustad does
          not control every aspect of an independent provider's
          data handling practices.
        </p>
      </section>

      <section>
        <h2 id="section-9">9. Data Security</h2>
        <p>
          We use reasonable technical and organizational measures
          intended to protect personal information against
          unauthorized access, alteration, disclosure, loss,
          or misuse.
        </p>
        <p>Depending on the system and information involved, measures may include:</p>
        <ul>
          <li>Access controls and role-based permissions.</li>
          <li>Secure communication and connection practices.</li>
          <li>Restricted access to administrative information.</li>
          <li>Account and transaction verification procedures.</li>
          <li>Reasonable backup, maintenance and security practices.</li>
        </ul>
        <p>
          No website, network, or electronic storage system can be
          guaranteed to be completely secure. Users should also
          protect their account credentials and avoid sharing
          passwords or verification codes.
        </p>
      </section>

      <section>
        <h2 id="section-10">10. Data Retention</h2>
        <p>
          We retain information for as long as reasonably necessary
          to fulfil the purposes for which it was collected, including
          enrollment administration, payment verification, programme
          records, appointment management, security, dispute resolution,
          and legal compliance.
        </p>
        <p>
          Retention periods may vary depending on the type of record,
          the nature of the service, applicable legal requirements,
          and legitimate operational needs.
        </p>
        <p>
          When information is no longer required, we will take
          reasonable steps to delete, anonymize, or securely dispose
          of it, subject to applicable retention obligations.
        </p>
      </section>

      <section>
        <h2 id="section-11">11. Your Choices and Requests</h2>
        <p>
          Subject to applicable law and legitimate recordkeeping
          requirements, you may contact Research Ustad to:
        </p>
        <ul>
          <li>Request information about personal data we hold about you.</li>
          <li>Ask us to correct inaccurate or incomplete information.</li>
          <li>Raise concerns about how your information is being used.</li>
          <li>
            Request deletion or withdrawal of consent where applicable
            and legally permissible.
          </li>
          <li>Update your contact or enrollment information.</li>
        </ul>
        <p>
          Some information may need to be retained for payment records,
          legal compliance, security, dispute handling, or other
          legitimate purposes.
        </p>
      </section>

      <section>
        <h2 id="section-12">12. Privacy of Students and Applicants</h2>
        <p>
          Students and applicants should provide only information
          that is accurate, relevant and necessary for the
          registration or application process.
        </p>
        <p>
          If you submit information about another person, you
          must have the appropriate authority or permission
          to provide that information.
        </p>
        <p>
          Parents or legal guardians should contact Research Ustad
          before submitting personal information on behalf of
          a minor where applicable consent or authorization is
          required.
        </p>
      </section>

      <section>
        <h2 id="section-13">13. International Data Processing</h2>
        <p>
          Some hosting, cloud, communication, or payment providers
          may process information through infrastructure located
          outside Bangladesh. Where this occurs, information may
          be subject to the laws and safeguards applicable to
          the relevant provider and jurisdiction.
        </p>
        <p>
          We aim to use service providers and safeguards appropriate
          to the nature of the information and the services being
          provided.
        </p>
      </section>

      <section>
        <h2 id="section-14">14. Changes to This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy to reflect changes in
          our services, information practices, technology, or
          legal requirements.
        </p>
        <p>
          The latest version will be published on this page with
          an updated revision date. Material changes may also be
          communicated through appropriate official channels.
        </p>
      </section>

      <section>
        <h2 id="section-15">15. Contact Regarding Privacy</h2>
        <p>
          If you have questions, requests, or concerns about this
          Privacy Policy or your personal information, please
          contact Research Ustad through the official{" "}
          <Link href="/contact">Contact page</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
