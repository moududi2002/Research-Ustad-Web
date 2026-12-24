/* The ids are fixed by the backend: the inquiry form sends them as they are.
   Titles and descriptions can be edited freely; `film` names a film in /public/film. */
export const services = [
  {
    id: "one-to-one-mentorship",
    film: "compass",
    title: "One-to-One Research Mentorship",
    description:
      "Personal research guidance based on your goals, challenges and current progress. Our mentors help you move forward step by step.",
    includes: ["Research roadmap", "Personalized feedback", "Problem solving"],
  },
  {
    id: "research-group-support",
    film: "field-social",
    title: "Research Group Support",
    description:
      "Support with team planning, task sharing, group discussions and research coordination to improve your team's overall work.",
    includes: ["Team planning", "Research coordination", "Progress review"],
  },
  {
    id: "lab-report-writing",
    film: "flask",
    title: "Lab Report Writing Support",
    description:
      "Learn how to structure lab reports, analyze results, create graphs, explain findings and follow proper academic writing standards.",
    includes: ["Report structure", "Data interpretation", "Academic format"],
  },
  {
    id: "academic-project-support",
    film: "gears",
    title: "Academic Project Support",
    description:
      "Guidance on choosing project topics, planning, implementation, testing and preparing clear project documentation.",
    includes: ["Project planning", "Implementation guidance", "Documentation"],
  },
  {
    id: "thesis-writing",
    film: "pen",
    title: "Thesis Writing & Research Guidance",
    description:
      "Step-by-step guidance on topic selection, literature review, research methods, data analysis and thesis writing.",
    includes: ["Topic & methodology", "Analysis guidance", "Thesis review"],
  },
  {
    id: "thesis-defence",
    film: "speech",
    title: "Thesis Defence Preparation",
    description:
      "Prepare for your thesis defence with presentation support, clear explanations of your research and practice for possible questions.",
    includes: ["Slide preparation", "Mock Q&A", "Confident presentation"],
  },
  {
    id: "paper-writing",
    film: "stacks",
    title: "Academic & Research Paper Writing",
    description:
      "Guidance on research paper structure, academic writing, references, editing, revisions and choosing the right journal.",
    includes: ["Paper structure", "Academic editing guidance", "Journal selection"],
  },
  {
    id: "journal-publication",
    film: "plane",
    title: "Journal Publication Support",
    description:
      "Guidance on journal selection, paper submission and the peer-review process. We also help identify journals that may offer zero publication fees for eligible papers.",
    includes: ["Submission guidance", "Peer-review response", "Conditional zero-fee options"],
  },
  {
    id: "premium-paper-access",
    film: "key",
    title: "Premium Research Paper Access",
    description:
      "Help finding free and legal versions of paid research papers through open-access sources, preprints and author-shared copies.",
    includes: ["Open-access discovery", "Preprint search", "Authorized copies"],
  },
] as const;

export const academicLevels = [
  "Undergraduate",
  "Masters",
  "MPhil",
  "PhD",
  "Postdoctoral",
  "Faculty / Researcher",
  "Other",
] as const;
