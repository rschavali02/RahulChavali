/** Everything listed on the homepage. Edit here; the layout lives in app/page.tsx. */

export type Job = {
  logo: string
  company: string
  tags?: string[]
  role: string
  dates: string
  text: string[]
  shipped?: string[]
}

export const JOBS: Job[] = [
  {
    logo: "/logos/ciridae.png",
    company: "Ciridae",
    tags: ["Seed", "Accel, a16z, General Catalyst"],
    role: "Forward Deployed Engineer",
    dates: "Sept 2026 – now",
    text: ["Diffusing AI into the mid-market.", "Things shipped include:"],
    shipped: [
      "Customer service voice agent for a smart-grid IoT company",
      "Text/call agent that creates estimates and proposals for a national landscaping firm",
      "Billing agent for a large restoration business",
    ],
  },
  {
    logo: "/logos/salesforce.svg",
    company: "Salesforce",
    role: "Associate Product Manager Intern",
    dates: "May 2026 – Aug 2026",
    text: [
      "Worked on improving the shopping agent on some of your favorite sites. Also helped PMs build better with AI tools.",
    ],
  },
  {
    logo: "/logos/deepgram.png",
    company: "Deepgram",
    tags: ["Series C"],
    role: "Voice AI Engineering & Product Associate",
    dates: "May 2025 – May 2026",
    text: [
      "Built new Voice AI + Agent tech, hired directly under the Chief Strategy Officer.",
      "Worked across Deepgram Labs, Applied Eng, Product, GTM, Dev Exp, Strategy, and Sales Eng.",
    ],
  },
  {
    logo: "/logos/washu.png",
    company: "McKelvey Fellowship",
    role: "President & Founding Exec",
    dates: "Dec 2024 – May 2026",
    text: [
      "Co-founded an organization of 60+ connecting WashU’s engineers and builders. Hosted a hackathon sponsored by 8VC and Meta.",
    ],
  },
  {
    logo: "/logos/washu.png",
    company: "Washington University in St. Louis",
    role: "B.S. Math & Computer Science",
    dates: "2023 – 2026",
    text: ["Named Scholar. Finished in three years."],
  },
]

export type Project = { name: string; href?: string; text: string }

export const PROJECTS: Project[] = [
  {
    name: "GFC Sim (Erevos)",
    text: "Lets Special Forces commanders rehearse high-stakes decisions against voice agents and live maps. Demoed to operators at Fort Bragg.",
  },
  {
    name: "EVA",
    href: "https://github.com/koji0701/devfest-2026",
    text: "An XR voice assistant that fills out an EMT’s hospital forms before the ambulance arrives. Won Google DevFest and the ElevenLabs prize.",
  },
  {
    name: "VocalFlow",
    href: "https://github.com/RahulC-DG/VoiceCreation",
    text: "Design and build web apps by talking. 25,000+ impressions.",
  },
  {
    name: "AI Voice Assistant",
    href: "https://github.com/rschavali02/AI-Voice-Assistant",
    text: "Handles everyday tasks through voice commands.",
  },
  {
    name: "Semantic Caching Tool",
    href: "https://github.com/rschavali02/Semantic_Caching_Tool",
    text: "A cache that matches queries by meaning instead of exact text.",
  },
  {
    name: "CNN Image Denoiser",
    href: "https://github.com/rschavali02/ML-Research--UNET-1D-CNN-Image-Denoiser",
    text: "A deep learning model that removes noise from images.",
  },
]

/** The grid is four columns; `wide` photos take two. */
export const PHOTOS: { src: string; caption: string; wide?: boolean }[] = [
  { src: "/photos/outdoors.jpg", caption: "Outdoors" },
  { src: "/photos/chiefs.jpg", caption: "KC Chiefs", wide: true },
  { src: "/photos/drumming.jpg", caption: "Drumming" },
  { src: "/photos/board-games.jpg", caption: "Board games" },
  { src: "/photos/soccer.jpg", caption: "Soccer" },
  { src: "/photos/poker.jpg", caption: "Poker" },
  { src: "/photos/superheroes.jpg", caption: "Superheroes" },
]
