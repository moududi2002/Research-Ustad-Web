import GatewayCharges from "@/components/legal/GatewayCharges";
import LegalPage, { type Point } from "@/components/legal/LegalPage";
import { BookOpen, Calculator, CalendarDays, FileText } from "lucide-react";
import RefundExample from "@/components/legal/RefundExample";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: "Refund rules for participants enrolled in paid courses offered by Research Ustad.",
  alternates: { canonical: "/return-and-refund-policy" },
};

const points: Point[] = [
  { icon: CalendarDays, title: "Seven days to ask", text: "Request a refund within seven calendar days from the date of the first scheduled class.", section: "section-2" },
  { icon: Calculator, title: "What is deducted", text: "The fee for classes already attended, and payment charges that are not returned to us.", section: "section-3" },
  { icon: FileText, title: "What to send", text: "Your registered name and contact, the course, the transaction number, the date and amount, and a short reason.", section: "section-6" },
  { icon: BookOpen, title: "Paid courses only", text: "Mentorship, consultation, thesis and publication services are not automatically covered.", section: "section-10" },
];

const sections = [
  { id: "section-1", name: "General Policy" },
  { id: "section-2", name: "Refund Eligibility Period" },
  { id: "section-3", name: "How the Refund Amount Is Calculated" },
  { id: "section-4", name: "Payment Gateway and Transaction Charges" },
  { id: "section-5", name: "Classes Already Attended" },
  { id: "section-6", name: "How to Submit a Refund Request" },
  { id: "section-7", name: "Refund Review and Processing" },
  { id: "section-8", name: "Course Cancellation or Major Changes by Research Ustad" },
  { id: "section-9", name: "Non-Refundable Items and Situations" },
  { id: "section-10", name: "Non-Course Services Are Excluded" },
  { id: "section-11", name: "Policy Updates and Contact" },
];

export default function ReturnAndRefundPolicyPage() {
  return (
    <LegalPage
      title="Return & Refund Policy"
      lead="A transparent refund framework for participants enrolled in paid courses offered by Research Ustad."
      updated="5 November 2026"
      path="/return-and-refund-policy"
      film="coins"
      points={points}
      sections={sections}
    >
      <div className="mb-10 border-l-[3px] border-ru-gold bg-ru-mist px-6 py-5">
        <strong>Scope of this policy:</strong> This policy applies only to
        paid courses offered by Research Ustad. It does not automatically
        apply to research services, consulting, customized projects,
        mentorship services, publication support, or other non-course
        services.
      </div>

      <section>
        <h2 id="section-1">1. General Policy</h2>
        <p>
          Research Ustad aims to provide a fair and transparent learning
          experience. If an enrolled participant is not satisfied with a
          paid course after attending classes during the initial one-week
          period, the participant may submit a refund request under the
          conditions described below.
        </p>
        <p>
          Any approved refund will be calculated after deducting the
          applicable fee for the classes already attended and any
          non-refundable payment gateway or transaction charges.
        </p>
      </section>

      <section>
        <h2 id="section-2">2. Refund Eligibility Period</h2>
        <p>
          A participant may request a refund within seven (7) calendar
          days from the date of the first scheduled class of the enrolled
          course.
        </p>
        <ul>
          <li>
            The request must be submitted through an official Research
            Ustad communication channel.
          </li>
          <li>
            The participant should provide their registered name,
            registration contact, course name and payment reference.
          </li>
          <li>
            Research Ustad may verify enrollment, payment and attendance
            records before approving the request.
          </li>
        </ul>
        <p>
          A request submitted after this initial seven-day period may
          not qualify under the standard refund arrangement. Any exception
          will be considered at the discretion of Research Ustad and
          subject to the circumstances and applicable law.
        </p>
      </section>

      <section>
        <h2 id="section-3">3. How the Refund Amount Is Calculated</h2>
        <p>
          If a refund request is approved, the fee corresponding to the
          classes already attended will be deducted from the course fee.
          Applicable payment gateway or transaction charges will also
          be deducted where they have already been charged and are
          non-refundable.
        </p>

        <h3>Refund calculation</h3>
        <RefundExample />

        <p>
          The figures above are illustrative only and are not actual
          Research Ustad course prices or gateway rates. The actual
          refund will be calculated using the participant's payment
          and attendance records.
        </p>

        <h3>Calculation method</h3>
        <p>
          <strong>Refundable amount =</strong> Amount actually paid
          towards the course − fee for attended classes − eligible
          non-refundable transaction charges.
        </p>
        <p>
          If a course contains sessions of different durations or
          separately priced components, Research Ustad may use the
          published session-wise fee structure or a reasonable
          proportional calculation to determine the attended portion.
        </p>
      </section>

      <section>
        <h2 id="section-4">4. Payment Gateway and Transaction Charges</h2>
        <p>
          Any applicable payment gateway fee, payment processing fee,
          transaction charge, or third-party service charge is payable
          by the participant, where applicable.
        </p>
        <p>
          If such a charge has already been imposed by the payment
          provider and is not returned to Research Ustad, it will
          not be included in the refundable amount.
        </p>
        <p>
          Please review{" "}
          <GatewayCharges />{" "}
          for further information about payment-related charges.
        </p>
      </section>

      <section>
        <h2 id="section-5">5. Classes Already Attended</h2>
        <p>
          The fee for each class attended by the participant will be
          deducted before calculating the refund.
        </p>
        <p>
          Attendance may be verified using official class attendance
          records, live-session participation records, learning-platform
          records, or other reasonable administrative records.
        </p>
        <p>
          Where a participant attends only part of a class, the
          treatment of that session may be determined according to
          the course's published attendance and fee structure.
        </p>
      </section>

      <section>
        <h2 id="section-6">6. How to Submit a Refund Request</h2>
        <p>
          Participants should submit a refund request through an
          official Research Ustad contact channel and include:
        </p>
        <ol>
          <li>Full name used during course registration.</li>
          <li>Registered email address or phone number.</li>
          <li>Course or programme name.</li>
          <li>Payment transaction ID or reference number.</li>
          <li>Payment date and amount.</li>
          <li>A short explanation of the refund request.</li>
        </ol>
        <p>
          Research Ustad may request additional information where
          necessary to verify the request.
        </p>
      </section>

      <section>
        <h2 id="section-7">7. Refund Review and Processing</h2>
        <p>
          Each refund request will be reviewed against enrollment,
          attendance and payment records.
        </p>
        <p>
          Once approved, the refund will normally be initiated through
          the original payment method or another reasonable method
          agreed upon with the participant, subject to payment provider
          availability and verification requirements.
        </p>
        <p>
          Processing time may vary depending on the bank, mobile
          financial service provider, card issuer, payment gateway,
          or other financial institution. Research Ustad cannot
          guarantee the exact time taken by an external provider.
        </p>
      </section>

      <section>
        <h2 id="section-8">8. Course Cancellation or Major Changes by Research Ustad</h2>
        <p>
          If Research Ustad cancels a paid course before it begins,
          or makes a material change that prevents the course from
          being delivered as substantially announced, affected
          participants may be offered an appropriate refund, credit,
          rescheduling, or alternative arrangement.
        </p>
        <p>
          The applicable arrangement will be communicated to the
          affected participants. Any refund will be subject to
          applicable law and the actual payment and service status.
        </p>
      </section>

      <section>
        <h2 id="section-9">9. Non-Refundable Items and Situations</h2>
        <p>
          Unless applicable law requires otherwise, the following
          are generally not refundable under this paid-course policy:
        </p>
        <ul>
          <li>
            Fees attributable to classes already attended.
          </li>
          <li>
            Gateway, transaction, or processing charges already
            collected by a third-party payment provider and not
            returned.
          </li>
          <li>
            Third-party costs already incurred on behalf of the
            participant, where clearly disclosed and legally
            non-refundable.
          </li>
        </ul>
        <p>
          A refund request may be declined where the participant
          submits false payment information, attempts to misuse
          the refund process, or fails to provide reasonably
          necessary verification information.
        </p>
        <p>
          This provision does not remove any rights that cannot
          legally be excluded under applicable law.
        </p>
      </section>

      <section>
        <h2 id="section-10">10. Non-Course Services Are Excluded</h2>
        <p>
          This policy does not automatically cover:
        </p>
        <ul>
          <li>Research consultation or customized research services.</li>
          <li>One-to-one or group mentorship outside a paid course.</li>
          <li>Research project or thesis-related services.</li>
          <li>Publication, editing, or other specialized services.</li>
          <li>Third-party publication, registration, or submission fees.</li>
          <li>
            Any other service that is not explicitly identified as
            a paid course.
          </li>
        </ul>
        <p>
          Such services, if offered, will be governed by their
          separately communicated service terms, written agreement,
          or applicable policy.
        </p>
      </section>

      <section>
        <h2 id="section-11">11. Policy Updates and Contact</h2>
        <p>
          Research Ustad may update this policy when necessary.
          The latest version will be published on the official website.
        </p>
        <p>
          For refund-related questions, please contact Research Ustad
          through the official{" "}
          <Link href="/contact">Contact page</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
