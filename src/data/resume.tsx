import { Icons } from "@/components/icons";
import { FolderKanban, House } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import type { ComponentType, SVGProps } from "react";

type Skill = { name: string; icon?: ComponentType<SVGProps<SVGSVGElement>> };

const skills: Skill[] = [
  { name: "MES / OEE" },
  { name: "SAP integration" },
  { name: "Mitsubishi PLC data" },
  { name: "Modbus TCP" },
  { name: "Node-RED" },
  { name: "KEBA machine data" },
  { name: "Arduino / Raspberry Pi" },
  { name: "Control wiring diagrams" },
  { name: "YOLO / OpenCV" },
  { name: "NVIDIA Jetson" },
  { name: "Python", icon: Python },
  { name: "TypeScript", icon: Typescript },
  { name: "React", icon: ReactLight },
  { name: "Next.js", icon: NextjsIconDark },
  { name: "NestJS / Node.js", icon: Nodejs },
  { name: "PostgreSQL", icon: Postgresql },
  { name: "SQL Server" },
  { name: "Docker", icon: Docker },
];

export const DATA = {
  name: "Kridsada Bunta",
  initials: "KB",
  url: "https://kridsada-bun.com",
  headline: "I connect machines, PLCs, cameras, and SAP to the software people use on the shop floor.",
  description:
    "Kridsada Bunta is a Manufacturing Systems Engineer in Rayong, Thailand, working on MES, OEE, PLC and SAP integration, factory data, and vision inspection.",
  summary:
    "I work on the production systems of an injection-molding plant at SNC Former Group in Rayong, Thailand. That covers the MES, production planning, warehouse management, and process data that operators, planners, and managers use every day.\n\nI usually handle a system from start to finish: collecting requirements from users, building and deploying it, training people, and supporting them after go-live. My background is in mechatronics, so I work at the machine and the control panel as well as in the database.",
  avatarUrl: "/kridsada.webp",
  ogImage: "/og.png",
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    projects: {
      order: 2, enabled: true,
      label: "Projects",
      heading: "Systems I have worked on",
      text: "Each page explains the problem, what I did, and where my part ended.",
    },
    work: { order: 3, enabled: true, heading: "Experience", presentLabel: "Present" },
    education: { order: 4, enabled: true, heading: "Education" },
    skills: { order: 5, enabled: true, heading: "Skills" },
    contact: {
      order: 6, enabled: true,
      label: "Contact",
      heading: "Get in touch",
      text: "Questions about a project here, or about connecting factory equipment to software? Email or LinkedIn works best.",
    },
  },
  skills,
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/projects", icon: FolderKanban, label: "Projects" },
  ],
  contact: {
    social: {
      email: { name: "Email", url: "mailto:kridsadabunta@gmail.com", icon: Icons.email, navbar: true },
      LinkedIn: { name: "LinkedIn", url: "https://www.linkedin.com/in/kridsada-bunta", icon: Icons.linkedin, navbar: true },
      GitHub: { name: "GitHub", url: "https://github.com/kridsadaa", icon: Icons.github, navbar: true },
    },
  },
  work: [
    {
      company: "SNC Serenity (SNC Former Group)",
      initials: "SNC",
      title: "Manufacturing Systems Engineer",
      start: "Jun 2025",
      end: undefined,
      description:
        "Main technical contact for system requests from operators, staff, and managers in the injection-molding department. I develop, deploy, and support the MES, production planning, maintenance ticketing, and warehouse systems, and connect them with SAP and machine data.",
    },
    {
      company: "SNC group companies",
      initials: "SNC",
      title: "Manufacturing Systems / IIoT Engineer, co-op",
      start: "Nov 2023",
      end: "May 2025",
      description:
        "Assembled control panels for IoT data collection, then installed, commissioned, and troubleshot them at production machines. Worked on parts counting with IP cameras, YOLOv5 defect detection on a Jetson Nano, and the first version of the warehouse system.",
    },
    {
      company: "SNC Creativity Anthology",
      initials: "SNC",
      title: "Automation & Robotics Engineer, co-op",
      start: "Nov 2022",
      end: "May 2023",
      description:
        "Operated and tuned a camera-guided ABB robot cell that picks compressors from pallets, re-taught positions for new models, and helped install additional cells. Also ran and adjusted machines on the air-conditioner coil line.",
    },
    {
      company: "BOI STEM++ Program",
      initials: "BOI",
      title: "Instructor, Machine Vision",
      start: "Nov 2026",
      end: undefined,
      description:
        "Designed and taught a 3-day hands-on course covering camera, lens, and lighting selection, OpenCV inspection, and YOLO training. Also assisted with the Enterprise Application course.",
    },
  ],
  education: [
    {
      school: "Suranaree University of Technology",
      initials: "SUT",
      degree: "B.Eng. Mechatronics Engineering, GPA 3.60. Work-integrated program under an SNC scholarship.",
      start: "2022",
      end: "2025",
    },
    {
      school: "Nakhon Ratchasima Technical College",
      initials: "NTC",
      degree: "Higher Vocational Certificate, Refrigeration and Air Conditioning",
      start: "2020",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "Machine signals to OEE",
      href: "/projects/machine-to-oee",
      dates: "2025 - Present",
      description: "Status from around 50 injection machines, carried through PLC, Node-RED, and MES into OEE reports, with production orders from SAP.",
      technologies: ["FX5U", "Modbus TCP", "Node-RED", "NestJS", "SAP"],
      image: "/projects/machine-to-oee.webp",
      links: [],
    },
    {
      title: "Machine data collection units",
      href: "/projects/data-collection-units",
      dates: "2023 - 2025",
      description: "Small panels that read machine signals safely and pass them to the database. Assembled, installed, and commissioned on site.",
      technologies: ["Optocoupler", "Arduino", "Raspberry Pi", "Node-RED"],
      image: "/projects/data-collection-units.webp",
      links: [],
    },
    {
      title: "Vision inspection and process data",
      href: "/projects/vision-inspection",
      dates: "2026 - Present",
      description: "Camera inspection for molded parts, linked with injection data to find which process conditions are related to defects.",
      technologies: ["YOLO", "OpenCV", "Python", "KEBA"],
      image: "/projects/vision-inspection.webp",
      links: [],
    },
    {
      title: "Camera-guided robot cell",
      href: "/projects/robot-cell",
      dates: "2022 - 2023",
      description: "A 6-axis ABB robot that picks compressors from pallets using a camera. Tuned until it ran without an operator watching it.",
      technologies: ["ABB", "HALCON cell", "Commissioning"],
      image: "/projects/robot-cell.webp",
      links: [],
    },
    {
      title: "Auto Bot",
      href: "/projects/auto-bot",
      dates: "2026 - Present",
      description: "Open-source tool that drives SAP GUI and Windows programs when there is no API to call.",
      technologies: ["Python", "Image matching", "UI Automation"],
      image: "/projects/auto-bot.webp",
      links: [{ type: "Source", href: "https://github.com/kridsadaa/auto-bot", icon: <Icons.github className="size-3" /> }],
    },
    {
      title: "Tuner Free",
      href: "https://tuner-free.kridsada-bun.com",
      dates: "2026 - Present",
      description: "A free browser instrument tuner with presets for Thai instruments. A side project, unrelated to factories.",
      technologies: ["React", "TypeScript", "Web Audio"],
      image: "/projects/tuner-free.webp",
      links: [{ type: "Source", href: "https://github.com/kridsadaa/tuner-free", icon: <Icons.github className="size-3" /> }],
    },
  ],
};
