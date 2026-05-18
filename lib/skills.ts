import { Blocks, Bot, ChartNoAxesCombined, Code2, UsersRound, Wallet } from "lucide-react";

export const skillGroups = [
  {
    id: "01",
    title: "Design",
    subhead: "Visual thinking at every layer",
    skills: [
      ["UI/UX Design", 95],
      ["Design Systems", 92],
      ["Motion & Animation", 88],
      ["Brand Identity", 85],
      ["Presentation Design", 90],
      ["Data Visualization", 82],
    ],
  },
  {
    id: "02",
    title: "Development",
    subhead: "From design to deployed",
    skills: [
      ["React / Next.js", 93],
      ["TypeScript", 88],
      ["Tailwind CSS", 95],
      ["Framer Motion", 85],
      ["Node.js / APIs", 80],
      ["WebGL / Three.js", 70],
    ],
  },
] as const;

export const domains = [
  { label: "Web3, Crypto & Decentralized Apps", icon: Blocks },
  { label: "Web3 Community Growth & Engagement", icon: UsersRound },
  { label: "DeFi, Wallets & Blockchain Infrastructure", icon: Wallet },
  { label: "Developer Tools & Full-Stack Products", icon: Code2 },
  { label: "AI Tools & Automation Products", icon: Bot },
  { label: "Dashboards, Analytics & Product UI", icon: ChartNoAxesCombined },
];
