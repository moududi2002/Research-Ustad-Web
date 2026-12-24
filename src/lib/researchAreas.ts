/* The six research fields. `match` decides which papers appear under each
   one, from the title, research area and keywords entered in the dashboard. */
export const researchAreas = [
  {
    key: "ai",
    name: "AI & Machine Learning",
    description: "Applied ML, deep learning, and responsible AI for real-world research problems.",
    topics: ["Computer vision", "NLP", "LLMs"],
    match: /machine learning|deep learning|artificial intelligence|neural|federated|explainable|transformer|computer vision|language processing/i,
  },
  {
    key: "health",
    name: "Health & Life Sciences",
    description: "Interdisciplinary research in public health, bioinformatics, and clinical data.",
    topics: ["Public health", "Bioinformatics", "Epidemiology"],
    match: /health|medical|disease|diabet|dementia|cancer|clinical|birth|brain|patient|retinopathy/i,
  },
  {
    key: "security",
    name: "Cybersecurity",
    description: "Threat modeling, secure systems, and privacy-preserving computation.",
    topics: ["Network security", "Cryptography", "Privacy"],
    match: /secur|privacy|blockchain|attack|intrusion|cryptograph|malware|deepfake/i,
  },
  {
    key: "climate",
    name: "Climate & Sustainability",
    description: "Environmental data science and sustainable development research.",
    topics: ["Climate data", "Renewables", "Policy"],
    match: /climate|sustainab|renewable|smart grid|power grid|energy trading|environmental/i,
  },
  {
    key: "social",
    name: "Social Sciences",
    description: "Quantitative and qualitative research on society, behavior, and policy.",
    topics: ["Behavior", "Development", "Education"],
    match: /social|education|student|behaviou?r|society|e-?learning/i,
  },
  {
    key: "data",
    name: "Data Science",
    description: "Statistical modeling, visualization, and reproducible research pipelines.",
    topics: ["Statistics", "Visualization", "Reproducibility"],
    match: /data (science|analy|mining|driven)|big data|predict|statistic|regression|forecast/i,
  },
];

export const fieldsOf = (text: string) =>
  researchAreas.filter((area) => area.match.test(text)).map((area) => area.key);
