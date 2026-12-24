import ProgrammePage from "@/components/courses/ProgrammePage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Higher Study",
  description: "Guidance on international education and scholarships from Research Ustad.",
  alternates: { canonical: "/higher-study" },
};

export default function Page() {
  return (
    <ProgrammePage
      film="globe"
      title="Higher Study"
      lead="Resources and guidance for international education and scholarship opportunities."
      topics={[
        { name: "Abroad opportunities", text: "International study programs and universities." },
        { name: "Scholarship news", text: "Current scholarship opportunities and updates." },
        { name: "University guidance", text: "Advice on choosing a university." },
        { name: "Application support", text: "Step-by-step help with applications." },
      ]}
    />
  );
}
