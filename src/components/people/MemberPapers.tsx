"use client";

import PaperRow from "@/components/papers/PaperRow";
import { buttonClass } from "@/components/ui/primitives";
import type { Paper } from "@/lib/types";
import { useState } from "react";

const STEP = 8;

export default function MemberPapers({ papers }: { papers: Paper[] }) {
  const [shown, setShown] = useState(STEP);
  return (
    <>
      <ol className="border-t-2 border-ru-navy">
        {papers.slice(0, shown).map((paper) => (
          <PaperRow key={paper.id} paper={paper} />
        ))}
      </ol>
      {shown < papers.length && (
        <button
          type="button"
          onClick={() => setShown(shown === STEP ? shown + 12 : papers.length)}
          className={buttonClass("outline", "mt-9 w-full cursor-pointer sm:w-auto")}
        >
          Show {shown === STEP ? Math.min(12, papers.length - shown) : papers.length - shown} more papers
        </button>
      )}
    </>
  );
}
