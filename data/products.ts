export interface Product {
  id: string;
  number: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  telegramMessage: string;
  popular: boolean;
}

export const products: Product[] = [
  {
    id: "portfolio-cv",
    number: "01",
    name: "Portfolio + CV",
    price: "৳499",
    description: "Professional personal portfolio website + modern CV design.",
    features: [
      "Modern portfolio website",
      "Professional CV design",
      "About Me section",
      "Skills & Technologies",
      "Projects Showcase",
      "Education & Achievements",
      "Contact & Social Links",
      "Mobile responsive",
      "Basic customization",
    ],
    telegramMessage: "Hi, I want to order Portfolio + CV → ৳499",
    popular: false,
  },
  {
    id: "assignment-presentation",
    number: "02",
    name: "Assignment + Presentation",
    price: "৳299",
    description: "Clean assignment formatting + professional presentation slides.",
    features: [
      "Assignment formatting",
      "Professional structure",
      "Clean document layout",
      "Presentation slides",
      "Visual organization",
      "PDF/PPT delivery",
    ],
    telegramMessage: "Hi, I want to order Assignment + Presentation → ৳299",
    popular: false,
  },
  {
    id: "project-presentation",
    number: "03",
    name: "Project + Presentation",
    price: "৳499",
    description: "University project support + professional presentation slides.",
    features: [
      "University project",
      "Modern UI",
      "Basic project setup",
      "Presentation slides",
      "GitHub support if required",
      "Basic deployment support",
    ],
    telegramMessage: "Hi, I want to order Project + Presentation → ৳499",
    popular: false,
  },
  {
    id: "portfolio-github-deployment",
    number: "04",
    name: "Portfolio + GitHub + Deployment",
    price: "৳599",
    description: "Professional portfolio website with GitHub setup and deployment included.",
    features: [
      "3D Hero Section",
      "Smooth Animations",
      "Skills & Technologies",
      "Projects Showcase",
      "Education & Achievements",
      "Contact & Social Links",
      "Fully Responsive — Mobile + PC",
      "Customization Based on Preference",
      "GitHub Setup — FREE",
      "Vercel Deployment — FREE",
      "Basic Revisions Included",
    ],
    telegramMessage: "Hi, I want to order Portfolio + GitHub + Deployment → ৳599",
    popular: true,
  },
];
