import ProgrammePage from "@/components/courses/ProgrammePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/language");

export default function Page() {
  return (
    <ProgrammePage
      film="speech"
      title="Language"
      lead="Language training for academic and professional opportunities around the world."
      topics={[
        { film: "book", name: "IELTS preparation", text: "Preparation for every part of the IELTS exam." },
        { film: "speech", name: "PTE training", text: "Pearson Test of English preparation." },
        { film: "pen", name: "Academic writing", text: "Writing for university and research." },
        { film: "field-social", name: "Communication skills", text: "Speaking and presenting with confidence." },
      ]}
    />
  );
}
