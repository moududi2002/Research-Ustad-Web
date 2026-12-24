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
      film="cap"
      title="Higher Study"
      lead="Resources and guidance for international education and scholarship opportunities."
      topics={[
        { film: "globe", name: "Abroad opportunities", text: "International study programs and universities." },
        { film: "trophy", name: "Scholarship news", text: "Current scholarship opportunities and updates." },
        { film: "compass", name: "University guidance", text: "Advice on choosing a university." },
        { film: "pen", name: "Application support", text: "Step-by-step help with applications." },
      ]}
    />
  );
}
