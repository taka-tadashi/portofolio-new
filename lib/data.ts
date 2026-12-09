import { AgentArt } from "@/components/ProjectArt";

// Edit isi website di sini
export const EMAIL = "keetadashi1995@gmail.com";

export const projects = [
  { title: "Multi-Agent Intelligence", text: "Agents that coordinate to solve problems together.", color: "#e3262f", Art: AgentArt },
  { title: "Biological Intelligence", text: "Studying neurons and memory for ideas AI can borrow.", color: "#ffcb12", image: "/images/project-biological-brain.webp" },
  { title: "Cloud Operations", text: "Azure security reviews and FinOps with OptScale.", color: "#1660d8", image: "/images/project-cloud-operations.webp" },
];

export const skills = [
  { group: "AI & research", color: "#e3262f", items: ["Agent workflows", "Multi-agent systems", "Biological memory"] },
  { group: "Cloud & governance", color: "#1660d8", items: ["Microsoft Azure", "Cloud security assessment", "FinOps (OptScale)", "Compliance reporting"] },
  { group: "Software", color: "#27a04a", items: ["Software engineering", "Web apps", "Open source"] },
];
