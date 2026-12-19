/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to update the portfolio.
 * ─────────────────────────────────────────────────────────────
 *  Everything visible on the site lives here: profile, journey,
 *  projects, certificates, skills and contact links.
 *  Add, remove or reorder items and the layout adapts.
 */

export const profile = {
  name: "Tahmid Islam Munna",
  shortName: "Munna",
  title: "Growth Partner & Digital Strategist",
  location: "Dhaka, Bangladesh",
  tagline: "Building digital platforms that help students learn, grow and succeed.",
  email: "tahmidmunna@yahoo.com",
  /** Production URL — used for SEO, canonical and Open Graph links. */
  siteUrl: "https://munna.pro.bd",
  stats: ["2,000+ students reached", "SSC 2026 Golden A+", "HSC 2028"],
};

export const nav = [
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export type JourneyEntry = {
  year: string;
  title: string;
  line: string;
  /** Marks the current / next level — highlighted with the accent colour. */
  current?: boolean;
};

export const journey: JourneyEntry[] = [
  { year: "2017", title: "The Beginning", line: "Started exploring the internet in Class 1." },
  { year: "2019", title: "Self-Taught", line: "Taught himself computer fundamentals through observation and practice." },
  { year: "2020–21", title: "Resourceful", line: "Built his own learning setup and began exploring design and digital tools." },
  { year: "2022", title: "First Certificates", line: "Mobile Photography and Digital Literacy, completed while still in school." },
  { year: "2023", title: "Skills Take Shape", line: "Graphics design, digital security, hardware, and advanced digital marketing." },
  { year: "2024", title: "Deeper Into Tech", line: "Robotics, SEO and content strategy, with a computer of his own." },
  { year: "2025", title: "Building for Others", line: "Founded Study Squad for fellow students." },
  { year: "2026", title: "Proof of Work", line: "Golden A+ in SSC, Dhaka College, reThink, Abedoni, and Tajrul's Classroom." },
  { year: "2027", title: "The Next Level", line: "Ten years in. This portfolio is the launchpad.", current: true },
];

export type Project = {
  name: string;
  role: string;
  outcome: string;
  url?: string;
};

export const projects: Project[] = [
  { name: "Study Squad", role: "Founder, 2025", outcome: "A student community for shared resources and peer leadership." },
  { name: "reThink", role: "Growth Partner", outcome: "Education growth reaching 2,000+ students." },
  { name: "Abedoni", role: "Creator", outcome: "A student support platform for guidance, news and results." },
  { name: "Result Portal", role: "Creator", outcome: "Fast SSC/HSC result search with full marksheets and GPA analytics." },
  {
    name: "Tajrul's Classroom",
    role: "Admin & Developer",
    outcome: "Building an education platform from the ground up.",
    url: "https://tajrulsclassroom.com",
  },
];

export type Certificate = { name: string; issuer: string; year: string };

export const certificates: Certificate[] = [
  { name: "Mobile Photography", issuer: "10 Minute School", year: "2022" },
  { name: "Digital Literacy", issuer: "ICT Division", year: "2022" },
  { name: "Basic Graphics Design", issuer: "Pentanik IT", year: "2023" },
  { name: "Digital Security Essentials", issuer: "Digital Security Agency", year: "2023" },
  { name: "Hardware Maintenance & Troubleshooting", issuer: "Muktopaath", year: "2023" },
  { name: "Advanced Digital Marketing", issuer: "Webcoder-IT", year: "2023" },
  { name: "Robotics Camp", issuer: "Roboment R&D Lab", year: "2024" },
  { name: "Cyber Hygiene", issuer: "The Asia Foundation & SAJIDA Foundation", year: "2025" },
  { name: "Victory Day Math Olympiad", issuer: "Josephite Math Club", year: "2025" },
];

export const skills = [
  "SEO",
  "Content Strategy",
  "Digital Marketing",
  "UI Design",
  "Graphic Design",
  "HTML",
  "Tailwind CSS",
  "Prompt Engineering",
  "AI Tools",
  "Community Building",
];

export type SocialKey = "facebook" | "youtube" | "instagram" | "messenger";

export const socials: { key: SocialKey; label: string; url: string }[] = [
  { key: "facebook", label: "Facebook", url: "https://facebook.com/tahmidislammunna" },
  { key: "youtube", label: "YouTube", url: "https://youtube.com/@tahmidislammunna" },
  { key: "instagram", label: "Instagram", url: "https://instagram.com/tahmid_munna" },
  { key: "messenger", label: "Messenger", url: "https://m.me/tahmidislammunna" },
];

export const contact = {
  heading: "Let's build something for students.",
  footerYear: "2027",
};
