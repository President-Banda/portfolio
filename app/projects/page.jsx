import ProjectsIndex from "./ProjectsIndex";
import { projectGalleries } from "./projectGalleries";

export const metadata = {
  title: "Projects | Albert Banda",
};

const projects = [
  {
    name: "EasyMEAL",
    id: "easymeal",
    description: "I designed and host EasyMEAL for EIH Chiweto. It brings monitoring, evaluation, accountability and learning into one place for project activities, indicators, workplans and forms. Self-healing containers and automated alerts keep it running.",
    images: projectGalleries.easymeal,
    link: "https://easymeal.chiweto.ch/",
    year: "2026",
    tags: ["Next.js", "PostgreSQL", "Redis", "Docker Compose", "AWS EC2", "Prometheus", "Grafana"]
  },
  {
    name: "UNDP Innovate 265",
    description: "Android app for gathering, storing, and overseeing grassroots-level innovation data. Built backend APIs, databases, and AWS infrastructure, plus a web interface dashboard.",
    images: projectGalleries.innovate,
    link: "https://play.google.com/store/apps/details?id=ch.chiweto.undpinnovations",
    linkLabel: "View on Google Play",
    year: "2022",
    tags: ["Android", "REST API", "MySQL", "AWS"]
  },
  {
    name: "Chiweto SMS Platform 2.0",
    description: "SMS-based system for bulk messaging and Q&A interactions via a web interface. Architected API endpoints for mobile integration and managed all hosting infrastructure.",
    images: projectGalleries.sms,
    link: "https://www.chiweto.ch/solutions/sms-platform",
    year: "2021",
    tags: ["Laravel", "PHP", "Kannel"]
  },
  {
    name: "Chiweto SMS Box",
    id: "sms-box",
    description: "Built a Django app that aggregates incoming SMS messages through Kannel’s SMSC integration.",
    images: projectGalleries.smsBox,
    link: "https://chiweto.ch/sms-box/",
    tags: ["Django", "Kannel", "SMS", "SMSC"]
  },
  {
    name: "SkyView Analytics",
    description: "Corporate website for SkyView Analytics Center — enterprise cloud, AI & IT solutions company in Malawi, featuring services, credentials, client stories, and team profiles.",
    images: projectGalleries.skyview,
    link: "https://skyviewanalytics.dev/",
    year: "2026",
    tags: ["Next.js", "React", "Tailwind CSS", "Motion"]
  },
  {
    name: "This Portfolio",
    description: "Anime-themed developer portfolio built with Next.js and Tailwind CSS, featuring dark mode, glassmorphic UI, and interactive design elements.",
    images: projectGalleries.portfolio,
    id: "this",
    link: "/",
    year: "2023",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"]
  },
  {
    name: "WishVibe",
    description: "A SkyView website build for WishVibe Platforms, with animated feature walkthroughs and product updates.",
    images: projectGalleries.wishvibe,
    link: "https://chimwemwephiri.com/wishvibe/",
    tags: ["WordPress", "Salient"]
  },
  {
    name: "Auxano Farm",
    description: "A SkyView storefront for browsing and ordering fresh produce and poultry.",
    images: projectGalleries.auxano,
    link: "https://auxanofarm.online/index.html",
    tags: ["HTML", "Tailwind CSS"]
  },
  {
    name: "Nyali App (Caring Hands)",
    description: "I handled hosting and deployment automation for the Django website behind Caring Hands’ bilingual mental health and wellness app.",
    images: projectGalleries.nyali,
    link: "https://nyaliapp.africa/",
    tags: ["Django"]
  },
  {
    name: "ActionAid Community Led Monitoring System",
    description: "Mobile and web data collection backed by APIs and AWS infrastructure. The system reached 12 districts across Malawi.",
    images: projectGalleries.clm,
    link: "/images/projects/clm-dashboard.png",
    linkLabel: "View Dashboard Screenshot",
    tags: ["Laravel", "REST API", "AWS", "Docker", "Jenkins"]
  },
  {
    name: "Chiweto e-market",
    description: "Contributed to Chiweto’s online marketplace, which connects farmers directly with buyers.",
    images: projectGalleries.emarket,
    link: "https://www.chiweto.ch/solutions/e-market",
    tags: ["Laravel"]
  },
  {
    name: "PALGNET Website",
    description: "Website for the Pan African Learning and Growth Network.",
    images: projectGalleries.palgnet,
    link: "https://palgnet.com/"
  },
  {
    name: "Business Growth Community (BGC)",
    description: "Community website for business growth initiatives.",
    images: projectGalleries.bgc,
    link: "https://bgc.palgnet.com/"
  },
  {
    name: "ISPA Website",
    description: "Website for the Institute of Security Professionals in Africa.",
    images: projectGalleries.ispa,
    link: "https://ispa.palgnet.com/"
  },
  {
    name: "LGR Website",
    description: "Website for Learning and Growth Resources magazine.",
    images: projectGalleries.lgr,
    link: "https://lgr.palgnet.com/"
  },
  {
    name: "IEA Website",
    description: "Website for the Institute of Executive Assistants in Africa.",
    images: projectGalleries.iea,
    link: "https://www.iea.palgnet.com/"
  },
];

const moreProjects = [
  {
    name: "Ministry of Education Digital Library",
    description: "Deployed a digital library with OCR search and trained Ministry and Teacher Training College staff to run it.",
    tags: ["Islandora", "Drupal", "Docker Compose", "Traefik"]
  },
  {
    name: "National Nutrition Information System",
    description: "Reviewed the system’s data flows and architecture for Nutrition International and ran workshops with health and nutrition teams."
  },
  {
    name: "Visio-Dei Stock Trading KYC",
    description: "Designed the backend architecture and built services and deployment pipelines for a stock-trading identity verification pilot.",
    tags: [".NET", "C#", "REST API", "Jenkins", "GitHub Actions"]
  },
  {
    name: "Chiweto Lens",
    description: "Infrastructure and hosting support for Chiweto’s computer vision system.",
    tags: ["AWS"]
  },
  {
    name: "Cropcare Malawi",
    description: "SkyView set up the app’s backend and database on a lightweight server and automated deployments.",
    tags: ["VPS"]
  },
  {
    name: "Zakudimba",
    description: "Managed website hosting and technical support through SkyView."
  },
  {
    name: "NetWorKing NMS",
    description: "Final-year project for the Polytechnic ICT Department. The desktop tool used SNMP to track campus network devices and flag outages.",
    tags: ["Python", "Tkinter", "SNMP"]
  },
  {
    name: "My Community My Solution Website",
    description: "Built a site with classmates for a student initiative that applied IT to local problems.",
    tags: ["PHP", "Bootstrap"]
  },
  {
    name: "TelPress Chichiri",
    description: "Archived school management prototype for Chichiri Secondary School.",
    tags: ["Laravel", "Bootstrap"]
  },
  {
    name: "Polytechnic Student Union Voting System",
    description: "Worked on testing and documentation for a student election prototype that never launched.",
    tags: ["Laravel", "Bootstrap"]
  },
  {
    name: "Office Management Portal",
    description: "Archived prototype for managing staff, tasks and an office asset register.",
    tags: ["Laravel"]
  },
  {
    name: "Tank Game",
    description: "An early game project built in Unity.",
    tags: ["Unity", "C#"]
  },
];

function withProjectIds(entries, prefix = "") {
  return entries.map(project => ({
    ...project,
    id: project.id ?? prefix + project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  }));
}

const galleries = withProjectIds(projects);
const additionalProjects = withProjectIds(moreProjects, "more-");

export default function Projects() {
  return (
    <section id="reference-projects" aria-labelledby="reference-projects-heading" className="portfolio-panel col-span-4 my-2 min-w-0 rounded-lg border border-solid border-sakura-light px-2 py-3 sm:mx-2 sm:p-5 md:col-span-3 md:col-start-2">
      <h1 id="reference-projects-heading" className="mb-1 text-2xl font-extrabold font-display sm:text-3xl">
        Reference <span className="text-red-700 dark:text-sakura">Projects</span>
      </h1>
      <hr className="mb-4 w-10 border-t-4 border-red-700 dark:border-sakura" />
      <ProjectsIndex projects={galleries} moreProjects={additionalProjects} />
    </section>
  );
}
