import ProgrammePage from "@/components/courses/ProgrammePage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trending Skills",
  description: "Training in cybersecurity, AI, data science and large language models from Research Ustad.",
  alternates: { canonical: "/trending" },
};

export default function Page() {
  return (
    <ProgrammePage
      film="bulb"
      title="Trending Skills"
      lead="Specialized training in the technologies and skills that are most in demand."
      topics={[
        { film: "field-security", name: "Cybersecurity", text: "Security protocols and good practice." },
        { film: "field-ai", name: "AI & machine learning", text: "Current techniques and how to apply them." },
        { film: "field-data", name: "Data science", text: "Data analysis and visualization." },
        { film: "speech", name: "LLMs", text: "Large language models and AI assistants." },
      ]}
    />
  );
}
