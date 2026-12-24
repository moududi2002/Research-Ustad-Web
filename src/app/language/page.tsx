import ProgrammePage from "@/components/courses/ProgrammePage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Language",
  description: "IELTS, PTE, academic writing and communication training from Research Ustad.",
  alternates: { canonical: "/language" },
};

export default function Page() {
  return (
    <ProgrammePage
      film="speech"
      title="Language"
      lead="Language training for academic and professional opportunities around the world."
      topics={[
        { name: "IELTS preparation", text: "Preparation for every part of the IELTS exam." },
        { name: "PTE training", text: "Pearson Test of English preparation." },
        { name: "Academic writing", text: "Writing for university and research." },
        { name: "Communication skills", text: "Speaking and presenting with confidence." },
      ]}
    />
  );
}
