export type ProjectStatus = "live" | "coming_soon";

export type Project = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  categoryColor: string;
  tags: string[];
  year: string;
  status: ProjectStatus;
  description: string;
  longDescription: string;
  link: string;
  linkLabel: string;
  thumbnail: string;
  accentColor: string;
};

export const projects: Project[] = [
  {
    id: "mern-dashboard",
    number: "01",
    title: "MERN Task Management Dashboard",
    shortTitle: "Task Dashboard",
    category: "Full Stack App",
    categoryColor: "#4DB8F0",
    tags: ["MongoDB", "Express", "React", "Node.js", "Dashboard UI"],
    year: "2024",
    status: "live",
    description: "MERN task management dashboard built for an internship program.",
    longDescription:
      "A full-stack task management dashboard built on the MERN stack. Plan work, track deadlines, and keep task progress visible across a clean, data-driven interface.",
    link: "https://mern-task-management-dashboard-nf4r.vercel.app/",
    linkLabel: "View Live App",
    thumbnail: "/projects/mern-dashboard.jpg",
    accentColor: "#4DB8F0",
  },
  {
    id: "venodesign",
    number: "02",
    title: "VenoDesign - Premium Web Studio",
    shortTitle: "VenoDesign",
    category: "Brand & Website",
    categoryColor: "#C8F04D",
    tags: ["Brand Identity", "Next.js", "Design System", "Web Studio"],
    year: "2024",
    status: "live",
    description: "VenoDesign is a premium web design studio.",
    longDescription:
      "India's premium portfolio studio - building bespoke, high-performance websites for creative professionals. 50+ portfolios delivered. ₹500 starting. 3-day delivery.",
    link: "https://www.venodesign.store/",
    linkLabel: "Visit VenoDesign",
    thumbnail: "/projects/venodesign.jpg",
    accentColor: "#C8F04D",
  },
  {
    id: "mandatemukti",
    number: "03",
    title: "MandateMukti - UPI AutoPay Manager",
    shortTitle: "MandateMukti",
    category: "Fintech Product",
    categoryColor: "#4ADDA8",
    tags: ["Fintech", "React", "Privacy", "UPI", "Product Design"],
    year: "2024",
    status: "live",
    description:
      "Find, cancel and dispute unwanted UPI AutoPay, e-mandate, NACH and subscription debits. Privately. For free.",
    longDescription:
      "Find, cancel and dispute unwanted UPI AutoPay, e-mandate, NACH and subscription debits. Your data stays on your device. We never store your SMS. 100% private.",
    link: "https://www.mandatemukti.in/",
    linkLabel: "Visit MandateMukti",
    thumbnail: "/projects/mandatemukti.jpg",
    accentColor: "#4ADDA8",
  },
  {
    id: "shadowleak",
    number: "04",
    title: "ShadowLeak - Screenshot Privacy Scanner",
    shortTitle: "ShadowLeak",
    category: "Privacy Tool",
    categoryColor: "#B44DF0",
    tags: ["Privacy", "Browser Tool", "Security", "In Development"],
    year: "2025",
    status: "coming_soon",
    description:
      "ShadowLeak scans your screenshots locally in your browser before you post them - revealing what sensitive data might be exposed.",
    longDescription:
      "ShadowLeak helps you scan screenshots locally in your browser before posting them. See what your screenshot reveals - metadata, sensitive text, location data - before it's too late.",
    link: "#",
    linkLabel: "Dropping Soon",
    thumbnail: "/projects/shadowleak.jpg",
    accentColor: "#B44DF0",
  },
];
