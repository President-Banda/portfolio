'use client';
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import TechPills from "../../components/TechPills";

const experiences = [
  {
    period: "Nov 2025 – Nov 2026",
    role: "Backend Engineer",
    company: "Visio-Dei",
    location: "Remote",
    type: "Contract",
    description: "I designed the database, service boundaries and REST APIs for online identity checks in a stock trading app. I built the .NET back end, wired up repeatable releases with Jenkins and GitHub Actions, and planned how it would run on AWS.",
    tags: [".NET", "REST API", "Jenkins", "GitHub Actions", "AWS", "Microservices"]
  },
  {
    period: "Jan 2024 – Present",
    role: "Freelance Authorized AWS Instructor (AAI)",
    company: "Discoverer International",
    location: "Orpington, London (Remote)",
    type: "Part Time",
    description: "I teach AWS in classrooms and online, using live demos and hands-on labs. When AWS changes something, I try it myself before I teach it. The demos get to surprise me first.",
    tags: ["AWS Training", "Cloud", "DevOps", "Virtual Labs", "Curriculum Design"]
  },
  {
    period: "Aug 2024 – Aug 2025",
    role: "Consultant – Community Led Monitoring System",
    company: "Chiweto / ActionAid Malawi",
    location: "Lilongwe, Malawi",
    type: "Contract",
    description: "I built the Laravel back end and APIs for collecting community reports on mobile and web. I set up AWS hosting, CI/CD and access controls, then documented how to run the system and walked the team through it. The rollout reached 12 districts.",
    tags: ["Laravel", "Docker", "AWS", "CI/CD", "REST API", "Security", "PostgreSQL"]
  },
  {
    period: "Nov 2024 – Apr 2025",
    role: "Consultant – National Nutrition Information System",
    company: "Imagivation Tech / Nutrition International",
    location: "Lilongwe, Malawi",
    type: "Contract",
    description: "I traced how nutrition data was collected, stored and shared, and found gaps in the database and links to other health systems. I ran workshops with health staff and data managers to turn those findings into recommendations the team could act on.",
    tags: ["System Design", "Health IT", "Stakeholder Management", "HMIS"]
  },
  {
    period: "May 2024 – Jul 2025",
    role: "Consultant – Digital Library System",
    company: "OBI / Imagivation Tech / Ministry of Education",
    location: "Lilongwe, Malawi",
    type: "Contract",
    description: "I deployed and maintained an Islandora and Drupal digital library on local and cloud servers. The stack had more than 15 containers, including OCR for searching scanned material. I built hands-on labs so staff could deploy and maintain it themselves.",
    tags: ["Linux", "Docker", "Drupal", "Islandora", "AWS", "Training"]
  },
  {
    period: "May 2022 – Aug 2025",
    role: "AWS Trainer",
    company: "GIBT – German Institute of Business & Technology",
    location: "Accra, Ghana (Remote)",
    type: "Part Time",
    description: "I designed and taught hands-on labs for AWS and DevOps. Learners wrote scripts, provisioned infrastructure with Terraform and ran apps in Docker. There’s only so much you can learn from a slide about a terminal.",
    tags: ["AWS", "DevOps", "Terraform", "Docker", "Python", "Linux"]
  },
  {
    period: "Oct 2020 – Present",
    role: "System Administrator / Web Developer",
    company: "EIH Chiweto",
    location: "Lilongwe, Malawi",
    type: "Full Time",
    description: "I run and secure the AWS infrastructure, automate releases and rollbacks, and take on-call shifts. I designed and host EasyMEAL, built SMS Box to pull incoming texts into one place, and maintain the ODK and Kobo survey systems. I’d rather have an alert tell me what broke than spend the evening guessing.",
    tags: ["Linux", "AWS", "Terraform", "Web Dev", "Security", "Bash", "Python"]
  },
  {
    period: "Dec 2021 – May 2022",
    role: "Backend Engineer – Innovate 265",
    company: "UNDP",
    location: "Lilongwe, Malawi",
    type: "Contract",
    description: "I built the database, business logic and secure APIs for a mobile app that collected local innovations. I also built the web front end and set up AWS hosting, including network rules and domain routing.",
    tags: ["REST API", "AWS", "Mobile Backend", "JWT", "Security", "MySQL"]
  },
  {
    period: "Dec 2020 – Jan 2022",
    role: "ICT Consultant",
    company: "Sajdi Consulting Engineering Centre",
    location: "Lilongwe, Malawi",
    type: "Contract",
    description: "I handled hardware, software and network faults, from troubleshooting to urgent patch and firmware updates. I logged what broke, what I changed and whether it fixed the problem, so the next person had somewhere to start.",
    tags: ["IT Support", "Networking", "Hardware", "Patch Management"]
  },
  {
    period: "Dec 2020 – Mar 2021",
    role: "SMS Platform Web Application",
    company: "EIH Chiweto",
    location: "Lilongwe, Malawi",
    type: "Project",
    description: "I built a dashboard for sending and receiving texts and designed the API endpoints that let the mobile app use it. I also set up and maintained the hosting.",
    tags: ["Web Dev", "API", "SMS", "Laravel", "Kannel"]
  },
  {
    period: "Jan 2018 – Feb 2019",
    role: "Coding Tutor",
    company: "Huawei Kids Coding Club",
    location: "Blantyre, Malawi",
    type: "Part Time",
    description: "I taught kids and teens how to build web pages with HTML, CSS and JavaScript. I put together exercises and study guides for different ages and kept parents in the loop. A working first web page is a pretty good plot twist.",
    tags: ["Teaching", "Coding", "Mentorship", "Curriculum Design"]
  },
];

const typeColors = {
  "Full Time": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Part Time": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "Contract": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "Project": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
};

const getYear = period => {
  const m = period.match(/\d{4}/);
  return m ? m[0] : '';
};

const sortedExperiences = [...experiences].sort(
  (a, b) => parseInt(getYear(b.period)) - parseInt(getYear(a.period))
);

const projectAnchors = new Set(["#reference-projects", "#easymeal", "#sms-box", "#this"]);

const Work = () => {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    if (projectAnchors.has(hash)) router.replace(`/projects${hash}`);
  }, [router]);

  return (
    <>
      {/* Experience Timeline */}
      <div className="portfolio-panel col-span-4 md:col-start-2 md:col-span-3 m-2 border border-solid border-sakura-light rounded-lg p-5">
        <span className="font-extrabold text-2xl font-display block mb-1">
          Experience <span className="text-red-700 dark:text-sakura">Timeline</span>
        </span>
        <hr className="border-t-4 border-red-700 dark:border-rose-400 mb-8 w-10" />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3 md:left-5 top-2 bottom-2 w-0.5 bg-sakura dark:bg-rose-900"></div>

          {sortedExperiences.map((exp, idx) => {
            const year     = getYear(exp.period);
            const prevYear = idx > 0 ? getYear(sortedExperiences[idx - 1].period) : null;
            const showYear = year !== prevYear;

            return (
              <div key={idx}>
                {/* Year marker */}
                {showYear && (
                  <motion.div
                    className="relative pl-10 md:pl-16 mb-3 mt-1 flex items-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  >
                    <div className="absolute left-0 md:left-1.5 top-1/2 -translate-y-1/2
                                    w-6 h-6 bg-red-700 rounded-full z-10 flex items-center justify-center shadow-md">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                    <span className="bg-red-700 text-white text-xs font-display font-extrabold
                                     px-4 py-1.5 rounded-full shadow-md tracking-wide">
                      {year}
                    </span>
                  </motion.div>
                )}

                {/* Timeline entry */}
                <motion.div
                  className="relative pl-10 md:pl-16 mb-5 group"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, ease: 'easeOut', delay: showYear ? 0.1 : 0 }}
                >
                  <div className="absolute left-0 md:left-2 top-3 w-5 h-5 bg-sakura-light dark:bg-rose-950 border-2 border-sakura dark:border-rose-800 rounded-full
                                  group-hover:bg-red-700 group-hover:border-red-700 transition-all duration-300 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-red-700 dark:bg-rose-300 group-hover:bg-white rounded-full transition-colors duration-300" />
                  </div>

                  <motion.div
                    className="border border-sakura-light dark:border-gray-700 rounded-xl p-4 glassmorphic-container
                                group-hover:border-red-700 transition-colors duration-300"
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div className="min-w-0">
                        <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white font-display leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-red-700 dark:text-sakura">{exp.company}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <span className="text-xs font-bold text-red-700 dark:text-sakura whitespace-nowrap">{exp.period}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${typeColors[exp.type]}`}>
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-gray-400 italic mb-2">{exp.location}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                      {exp.description}
                    </p>

                    <TechPills tags={exp.tags} />
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Work;
