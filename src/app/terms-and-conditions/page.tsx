import GatewayCharges from "@/components/legal/GatewayCharges";
import LegalPage, { type Point } from "@/components/legal/LegalPage";
import { ClipboardCheck, Milestone, PenLine, Scale } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing the use of the Research Ustad website, courses, research activities, mentorship and appointments.",
  alternates: { canonical: "/terms-and-conditions" },
};

const points: Point[] = [
  { icon: ClipboardCheck, title: "Confirming a place", text: "Sending a form does not by itself confirm a place. It may wait for an eligibility review, a free seat or a verified payment.", section: "section-4" },
  { icon: Scale, title: "Honest research", text: "Plagiarism, invented data and improper authorship are prohibited for everyone who takes part.", section: "section-10" },
  { icon: PenLine, title: "Your work is yours", text: "Participants keep the rights in their original work, subject to third-party rights and any agreement.", section: "section-11" },
  { icon: Milestone, title: "No promised results", text: "We do not guarantee publication, scholarships, admission, jobs or exam results.", section: "section-13" },
];

const sections = [
  { id: "section-1", name: "Introduction and Acceptance" },
  { id: "section-2", name: "Who Is Covered by These Terms?" },
  { id: "section-3", name: "Website and Service Use" },
  { id: "section-4", name: "Course Registration and Enrollment" },
  { id: "section-5", name: "Course Fees and Payment Terms" },
  { id: "section-6", name: "Return and Refund Policy for Paid Courses" },
  { id: "section-7", name: "Research Associates (RA) and Junior Researchers" },
  { id: "section-8", name: "Advisors and Mentors" },
  { id: "section-9", name: "Team Members, Coordinators and Representatives" },
  { id: "section-10", name: "Research Integrity and Academic Ethics" },
  { id: "section-11", name: "Authorship, Intellectual Property and Materials" },
  { id: "section-12", name: "Confidentiality and Non-Disclosure" },
  { id: "section-13", name: "Certificates and Academic Outcomes" },
  { id: "section-14", name: "Scheduling, Changes and Service Availability" },
  { id: "section-15", name: "Suspension and Termination" },
  { id: "section-16", name: "Third-Party Services and External Links" },
  { id: "section-17", name: "Limitation of Responsibility" },
  { id: "section-18", name: "Privacy and Personal Information" },
  { id: "section-19", name: "Changes to These Terms" },
  { id: "section-20", name: "Governing Law and Dispute Resolution" },
  { id: "section-21", name: "Contact and Policy Questions" },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      lead="These terms govern your access to and participation in Research Ustad's website, educational programmes, research activities, mentorship, appointments and related services."
      updated="5 November 2026"
      path="/terms-and-conditions"
      film="shield"
      points={points}
      sections={sections}
    >
      <div className="mb-10 border-l-[3px] border-ru-gold bg-ru-mist px-6 py-5">
        <strong>Important:</strong> By accessing our website, registering for
        a programme, submitting an application, accepting an appointment, or
        participating in any Research Ustad activity, you acknowledge that
        you have read and agree to the applicable terms below.
      </div>

      <section>
        <h2 id="section-1">1. Introduction and Acceptance</h2>
        <p>
          Research Ustad ("Research Ustad", "we", "our", or "us") is an
          academic and research-oriented platform that provides educational
          programmes, research guidance, mentorship, training, academic
          support, research collaboration opportunities and related
          services.
        </p>
        <p>
          These Terms & Conditions apply to all individuals and entities
          accessing, using, representing, or participating in Research Ustad
          activities, whether online or offline.
        </p>
        <p>
          If you do not agree with these terms, you should not use the
          relevant service, submit an application, make a payment, or
          participate in the applicable programme or activity.
        </p>
      </section>

      <section>
        <h2 id="section-2">2. Who Is Covered by These Terms?</h2>
        <p>
          These terms apply, as relevant to each person's role, to:
        </p>
        <ul>
          <li>Students, course participants, trainees and applicants.</li>
          <li>Research Associates (RA) and Junior Researchers.</li>
          <li>Advisors, academic advisors and subject-matter experts.</li>
          <li>Mentors, research mentors and programme instructors.</li>
          <li>Team Leads, coordinators, moderators and administrators.</li>
          <li>
            Employees, contractors, volunteers, interns, collaborators and
            authorized representatives.
          </li>
          <li>
            Visitors, registered users, service clients and other people
            interacting with Research Ustad.
          </li>
        </ul>
        <p>
          Some provisions apply only to specific roles. For example, course
          payment rules apply to paid-course participants, while appointment
          and research confidentiality provisions apply to appointed
          personnel and collaborators.
        </p>
      </section>

      <section>
        <h2 id="section-3">3. Website and Service Use</h2>
        <p>
          Users agree to use the Research Ustad website and services only
          for lawful, legitimate and authorized purposes.
        </p>
        <p>Users must not:</p>
        <ul>
          <li>
            Submit false, misleading, fabricated, or impersonated identity
            or academic information.
          </li>
          <li>
            Attempt unauthorized access to accounts, systems, databases,
            payment processes, or administrative interfaces.
          </li>
          <li>
            Distribute malware, harmful code, spam, or content intended to
            disrupt our services.
          </li>
          <li>
            Harass, threaten, discriminate against, or abuse another
            participant, student, staff member, advisor, or mentor.
          </li>
          <li>
            Copy, redistribute, resell, or commercially exploit restricted
            Research Ustad materials without written permission.
          </li>
          <li>
            Misrepresent their relationship with Research Ustad or claim
            authority they have not been granted.
          </li>
        </ul>
      </section>

      <section>
        <h2 id="section-4">4. Course Registration and Enrollment</h2>
        <p>
          Registration for a course, workshop, training programme, or
          mentorship activity may require personal, academic and contact
          information. Participants are responsible for ensuring that the
          information they provide is accurate and current.
        </p>
        <ul>
          <li>
            Submission of a registration form does not necessarily confirm
            enrollment.
          </li>
          <li>
            Enrollment may be confirmed after eligibility review, seat
            availability, payment verification, or other stated requirements.
          </li>
          <li>
            Course schedules, instructors, learning platforms and delivery
            arrangements may be updated when reasonably necessary.
          </li>
          <li>
            Participants must follow the instructions communicated through
            official Research Ustad channels.
          </li>
          <li>
            Access to course materials or private groups may be limited to
            enrolled participants.
          </li>
        </ul>
      </section>

      <section>
        <h2 id="section-5">5. Course Fees and Payment Terms</h2>
        <p>
          The applicable course or programme fee will be communicated through
          the official course announcement, registration page, invoice, or
          other authorized communication.
        </p>
        <ul>
          <li>
            Participants must pay the applicable fee using the payment
            methods officially provided or approved by Research Ustad.
          </li>
          <li>
            Enrollment may remain pending until the payment has been
            successfully verified.
          </li>
          <li>
            Participants must provide accurate transaction information when
            requested for payment verification.
          </li>
          <li>
            A payment screenshot or transaction claim alone does not
            guarantee successful payment confirmation.
          </li>
          <li>
            Duplicate, failed, reversed, or disputed transactions will be
            reviewed using available transaction records.
          </li>
        </ul>

        <h3>5.1 Payment Gateway and Transaction Charges</h3>
        <p>
          Any applicable payment gateway fee, transaction fee, processing
          fee, or payment service charge imposed in connection with a
          transaction shall be borne by the student or customer, where
          applicable, in addition to the stated course or service fee.
        </p>
        <p>
          The applicable charge may vary depending on the payment method
          and payment service provider. The final payable amount should be
          reviewed before completing the transaction.
        </p>
        <p>
          For further information, please see{" "}
          <GatewayCharges />.
        </p>
        <p>
          Charges already imposed by an external payment provider are
          generally not refundable by Research Ustad, subject to applicable
          law and the provider's own rules.
        </p>
      </section>

      <section>
        <h2 id="section-6">6. Return and Refund Policy for Paid Courses</h2>
        <p>
          The Return & Refund Policy applies exclusively to paid courses
          offered by Research Ustad, unless a specific programme expressly
          states otherwise.
        </p>
        <p>
          Refund requests, eligibility, deductions and processing are
          governed by the separate{" "}
          <Link href="/return-and-refund-policy">
            Return & Refund Policy
          </Link>.
        </p>
        <p>
          This course-specific refund policy does not automatically apply
          to research services, consulting, publication-related services,
          customized projects, donations, third-party fees, or other
          non-course services.
        </p>
      </section>

      <section>
        <h2 id="section-7">7. Research Associates (RA) and Junior Researchers</h2>
        <p>
          Research Associates and Junior Researchers may be appointed or
          onboarded to participate in research, academic, administrative,
          training, or organizational activities.
        </p>
        <p>Depending on the appointment or assignment, they may be required to:</p>
        <ul>
          <li>
            Complete assigned research, literature review, data collection,
            analysis, documentation, or administrative tasks responsibly.
          </li>
          <li>
            Follow research protocols, supervisor instructions, timelines,
            and reporting procedures.
          </li>
          <li>
            Maintain confidentiality of unpublished research, participant
            information, internal documents and organizational materials.
          </li>
          <li>
            Communicate progress honestly and report errors, limitations,
            conflicts of interest, or research-integrity concerns.
          </li>
          <li>
            Avoid plagiarism, fabricated data, falsification, unauthorized
            data sharing and other forms of academic misconduct.
          </li>
          <li>
            Use organizational resources only for authorized purposes.
          </li>
        </ul>
        <p>
          Appointment as an RA or Junior Researcher does not by itself
          guarantee employment, salary, stipend, scholarship, authorship,
          publication, admission, or a future appointment. Any compensation,
          benefits, duration, duties and special conditions must be
          confirmed in a separate written appointment or engagement document.
        </p>
        <p>
          Volunteers and interns must not represent themselves as employees
          or authorized decision-makers unless expressly appointed to such
          a position.
        </p>
      </section>

      <section>
        <h2 id="section-8">8. Advisors and Mentors</h2>
        <p>
          Advisors and Mentors may provide academic guidance, research
          supervision, subject-specific advice, training, feedback, or
          professional support within the scope of their appointment.
        </p>
        <ul>
          <li>
            Advisors and Mentors should provide guidance within their
            relevant expertise and assigned responsibilities.
          </li>
          <li>
            They must communicate professionally and treat students and
            colleagues respectfully.
          </li>
          <li>
            They must protect confidential student, research and
            organizational information.
          </li>
          <li>
            They must disclose relevant conflicts of interest.
          </li>
          <li>
            They must not make unauthorized promises regarding publication,
            scholarships, admissions, employment, or guaranteed academic
            outcomes.
          </li>
          <li>
            They must not misuse their role, authority, access, or
            relationship with students or junior researchers.
          </li>
        </ul>
        <p>
          An Advisor or Mentor appointment does not automatically establish
          an employment relationship. Compensation, honorarium, workload,
          duration, deliverables and other conditions will be governed by
          the relevant written agreement or appointment letter, where
          applicable.
        </p>
      </section>

      <section>
        <h2 id="section-9">9. Team Members, Coordinators and Representatives</h2>
        <p>
          Team Leads, coordinators, moderators, administrators and other
          representatives must act within the authority assigned to them.
          They must follow internal procedures and maintain professional
          conduct when communicating on behalf of Research Ustad.
        </p>
        <p>
          No team member may independently enter into a financial,
          contractual, academic, or legal commitment on behalf of Research
          Ustad unless authorized to do so.
        </p>
        <p>
          Access to internal systems, official accounts, student records,
          research files, or communication channels must be limited to
          legitimate role-related purposes.
        </p>
      </section>

      <section>
        <h2 id="section-10">10. Research Integrity and Academic Ethics</h2>
        <p>
          Research Ustad expects all participants and appointed personnel
          to uphold academic honesty, transparency and responsible research
          practices.
        </p>
        <p>Prohibited activities include:</p>
        <ul>
          <li>Plagiarism or unattributed use of another person's work.</li>
          <li>Fabrication or falsification of research data or results.</li>
          <li>
            Manipulation of images, results, references, or research records
            in a misleading manner.
          </li>
          <li>
            Unauthorized use of confidential, personal, or restricted data.
          </li>
          <li>
            Improper authorship practices, including gift, guest, or
            undisclosed ghost authorship.
          </li>
          <li>
            Submission of work that violates the rules of a university,
            journal, conference, funder, or other relevant institution.
          </li>
        </ul>
        <p>
          Research guidance and editorial support do not authorize anyone
          to misrepresent authorship, contribution, data ownership, or
          academic responsibility. Each researcher remains responsible
          for the accuracy and integrity of their own submissions.
        </p>
      </section>

      <section>
        <h2 id="section-11">11. Authorship, Intellectual Property and Materials</h2>
        <p>
          Ownership and permitted use of course materials, presentations,
          recordings, research documents, software, datasets, reports,
          and other intellectual property will depend on the source,
          applicable law, third-party rights and any written agreement.
        </p>
        <ul>
          <li>
            Research Ustad's original branding, website content, course
            materials and proprietary resources may not be copied,
            resold, or redistributed without permission.
          </li>
          <li>
            Students and participants retain rights in their original
            work, subject to third-party rights and any applicable
            collaboration or institutional agreement.
          </li>
          <li>
            Authorship must reflect actual scholarly contributions and
            follow relevant journal, conference and institutional rules.
          </li>
          <li>
            Data, code and materials supplied by third parties remain
            subject to their applicable licenses and restrictions.
          </li>
        </ul>
        <p>
          Any specific transfer, license, confidentiality obligation, or
          ownership arrangement must be recorded in a separate written
          agreement where necessary.
        </p>
      </section>

      <section>
        <h2 id="section-12">12. Confidentiality and Non-Disclosure</h2>
        <p>
          Users and appointed personnel may receive access to confidential
          information, including unpublished research, student records,
          personal data, internal discussions, business information,
          credentials and non-public documents.
        </p>
        <p>
          Such information must not be disclosed, published, copied,
          transferred, or used outside the authorized purpose without
          appropriate permission, except where disclosure is legally
          required.
        </p>
        <p>
          Confidentiality obligations may continue after a person's
          course participation, appointment, collaboration, or other
          relationship with Research Ustad ends.
        </p>
      </section>

      <section>
        <h2 id="section-13">13. Certificates and Academic Outcomes</h2>
        <p>
          Certificates, participation letters, experience letters, or
          other acknowledgements may be issued only when the relevant
          eligibility and verification requirements are met.
        </p>
        <p>
          Research Ustad does not guarantee publication acceptance,
          journal indexing, scholarship awards, university admission,
          employment, examination results, or any other external academic
          or professional outcome.
        </p>
        <p>
          Decisions made by universities, journals, publishers, funding
          agencies, examination bodies and other independent organizations
          remain outside Research Ustad's control.
        </p>
      </section>

      <section>
        <h2 id="section-14">14. Scheduling, Changes and Service Availability</h2>
        <p>
          Research Ustad may reasonably modify class schedules, instructors,
          session formats, platforms, programme content, or administrative
          arrangements when required.
        </p>
        <p>
          Participants will be informed through available official
          communication channels when material changes affect a programme.
          Website access and digital services may occasionally be interrupted
          for maintenance, security, technical issues, or circumstances
          beyond our control.
        </p>
      </section>

      <section>
        <h2 id="section-15">15. Suspension and Termination</h2>
        <p>
          Research Ustad may restrict, suspend, or terminate access to a
          service, course, group, account, appointment, or organizational
          activity where reasonably necessary, including in cases of:
        </p>
        <ul>
          <li>Serious misconduct, harassment, or abusive behavior.</li>
          <li>Fraudulent registration or payment-related misconduct.</li>
          <li>Unauthorized access or misuse of organizational resources.</li>
          <li>Academic misconduct or breach of research integrity.</li>
          <li>Confidentiality or data-protection violations.</li>
          <li>Repeated failure to meet agreed responsibilities.</li>
          <li>Legal, security, or operational requirements.</li>
        </ul>
        <p>
          Where appropriate, Research Ustad may review the matter and
          provide an opportunity for clarification. Any financial
          consequences will be handled under the applicable agreement
          and policy.
        </p>
      </section>

      <section>
        <h2 id="section-16">16. Third-Party Services and External Links</h2>
        <p>
          Research Ustad may use or link to third-party platforms for
          payment processing, online classes, communication, cloud storage,
          academic resources, or other services.
        </p>
        <p>
          Such platforms may have their own terms, privacy policies, fees,
          and security practices. Research Ustad is not responsible for
          independent third-party decisions or services beyond its
          reasonable control.
        </p>
      </section>

      <section>
        <h2 id="section-17">17. Limitation of Responsibility</h2>
        <p>
          Research Ustad aims to provide accurate and useful educational
          and research support. However, information and guidance are
          provided for their stated academic or informational purpose and
          do not constitute a guarantee of a particular result.
        </p>
        <p>
          To the extent permitted by applicable law, Research Ustad is
          not responsible for indirect losses arising from a user's
          independent decisions, third-party services, or external
          academic decisions.
        </p>
        <p>
          Nothing in these terms excludes liability that cannot lawfully
          be excluded or limits any non-waivable rights under applicable
          law.
        </p>
      </section>

      <section>
        <h2 id="section-18">18. Privacy and Personal Information</h2>
        <p>
          Personal information is handled according to our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>. By using relevant
          services, users acknowledge that information may be processed
          for registration, communication, administration, security,
          payment verification and other disclosed purposes.
        </p>
      </section>

      <section>
        <h2 id="section-19">19. Changes to These Terms</h2>
        <p>
          Research Ustad may update these Terms & Conditions from time
          to time to reflect changes in its services, operational
          requirements, legal obligations, or policies.
        </p>
        <p>
          The updated version will be published on the official website
          with a revised date. Continued use of the relevant services
          after the effective date of an update constitutes acceptance
          of the updated terms, to the extent permitted by law.
        </p>
      </section>

      <section>
        <h2 id="section-20">20. Governing Law and Dispute Resolution</h2>
        <p>
          These terms shall be interpreted in accordance with the
          applicable laws of Bangladesh, subject to mandatory legal
          requirements and the jurisdiction of competent courts.
        </p>
        <p>
          Where appropriate, parties are encouraged to first attempt
          to resolve concerns through good-faith communication with
          Research Ustad before pursuing formal remedies.
        </p>
      </section>

      <section>
        <h2 id="section-21">21. Contact and Policy Questions</h2>
        <p>
          For questions, clarification, or concerns regarding these
          Terms & Conditions, please use the official contact options
          available at{" "}
          <Link href="/contact">researchustad.org/contact</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
