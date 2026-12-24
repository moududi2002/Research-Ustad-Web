import ProgrammePage from "@/components/courses/ProgrammePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/higher-study");

export default function Page() {
  return (
    <ProgrammePage
      film="cap"
      title="Higher Study"
      lead="Resources and guidance for international education and scholarship opportunities."
      topics={[
        { film: "globe", name: "Study abroad", text: "International study programmes and universities." },
        { film: "trophy", name: "Scholarship news", text: "Current scholarship opportunities and updates." },
        { film: "compass", name: "University guidance", text: "Advice on choosing a university." },
        { film: "pen", name: "Application support", text: "Step-by-step help with applications." },
      ]}
    />
  );
}
