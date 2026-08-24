import React from 'react';

const education = [
  { year: "2026", title: "AWS Certified DevOps Engineer – Professional", institution: "Amazon Web Services", detail: "Automating and operating scalable, highly available systems on AWS" },
  { year: "2026", title: "KCNA: Kubernetes and Cloud Native Associate", institution: "The Linux Foundation", detail: "Cloud-native technologies and Kubernetes ecosystem" },
  { year: "2026", title: "AWS Certified Machine Learning Engineer – Associate", institution: "Amazon Web Services", detail: "Machine learning engineering on AWS" },
  { year: "2025", title: "AWS Certified AI Practitioner", institution: "Amazon Web Services", detail: "AI/ML concepts and AWS AI services" },
  { year: "2025", title: "AWS Certified Developer – Associate", institution: "Amazon Web Services", detail: "Developing and maintaining applications on AWS" },
  { year: "2025", title: "AWS Certified Solutions Architect – Professional", institution: "Amazon Web Services", detail: "Advanced system design and enterprise architecture on AWS" },
  { year: "2025", title: "Kubernetes and Cloud Native Essentials (LFS250)", institution: "The Linux Foundation", detail: "Container orchestration and cloud-native fundamentals" },
  { year: "2024", title: "AWS Certified Machine Learning – Specialty", institution: "Amazon Web Services", detail: "Designing and implementing ML solutions on AWS" },
  { year: "2023", title: "Champion – AWS Authorized Instructor", institution: "Amazon Web Services", detail: "Recognised as a top-performing AWS training partner instructor" },
  { year: "2023", title: "AWS Certified SysOps Administrator – Associate", institution: "Amazon Web Services", detail: "Deploy, manage, and operate scalable AWS systems" },
  { year: "2023", title: "Front End Development Libraries", institution: "freeCodeCamp", detail: "React, Redux, Bootstrap, jQuery and D3.js" },
  { year: "2022", title: "ALX-T Cloud Developer Nanodegree", institution: "Udacity", detail: "Full cloud developer program: microservices, Kubernetes, CI/CD on AWS" },
  { year: "2022", title: "AWS Certified Solutions Architect – Associate", institution: "Amazon Web Services", detail: "Cloud solution design and AWS best practices" },
  { year: "2022", title: "AWS re/Start Graduate", institution: "Amazon Web Services", detail: "Cloud computing fundamentals and career preparation" },
  { year: "2022", title: "SQL Basic", institution: "HackerRank", detail: "SQL querying and relational database fundamentals" },
  { year: "2021", title: "AWS Certified Cloud Practitioner", institution: "Amazon Web Services", detail: "Foundational AWS cloud concepts, services, and billing" },
  { year: "2020", title: "BSc. Information Technology (Second Upper Class)", institution: "University of Malawi – The Polytechnic", detail: "4-year undergraduate degree in Information Technology, graduated with honours", highlight: true },
];

const institutionBadge = (institution) => {
  if (institution.includes("Amazon"))     return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200";
  if (institution.includes("Linux"))      return "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200";
  if (institution.includes("Udacity"))    return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
  if (institution.includes("freeCode"))   return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
  if (institution.includes("HackerRank")) return "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-200";
  return "bg-sakura text-gray-800";
};

const providerLabel = (institution) => {
  if (institution.includes("Amazon"))     return "AWS";
  if (institution.includes("Linux"))      return "LF";
  if (institution.includes("Udacity"))    return "UD";
  if (institution.includes("freeCode"))   return "FC";
  if (institution.includes("HackerRank")) return "HR";
  return "UNI";
};

// Group a year's items by institution → [institution, certs][]
const groupByInstitution = (items) => {
  const groups = {};
  items.forEach(item => {
    (groups[item.institution] = groups[item.institution] || []).push(item);
  });
  return Object.entries(groups);
};

const CertCard = ({ cert }) => (
  <div className={`glassmorphic-container p-3 rounded-xl border transition-all duration-300 hover:border-red-700 w-full
    ${cert.highlight ? "border-red-700 shadow-lg" : "border-sakura-light"}`}>
    <h3 className={`text-xs md:text-sm font-bold font-[Dosis] leading-snug mb-1
      ${cert.highlight ? "text-red-700" : "text-gray-900 dark:text-white"}`}>
      {cert.highlight && "🎓 "}{cert.title}
    </h3>
    <p className="text-xs text-gray-500 dark:text-gray-400 font-[Dosis]">{cert.detail}</p>
  </div>
);

// A branch off the trunk: provider pill on a twig, certifications hanging off it like leaves
const ProviderBranch = ({ institution, certs, side, mobile }) => {
  const isLeft = side === "left";

  const twig = mobile
    ? "absolute left-[-28px] top-1/2 -translate-y-1/2 w-7 h-0.5 bg-sakura"
    : isLeft
      ? "absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-5 h-0.5 bg-sakura"
      : "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full w-5 h-0.5 bg-sakura";

  const nodeDot = mobile
    ? "absolute left-[-33px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-red-700 rounded-full border-2 border-white dark:border-dark-color z-10"
    : isLeft
      ? "absolute -right-5 top-1/2 -translate-y-1/2 translate-x-full w-2.5 h-2.5 bg-red-700 rounded-full border-2 border-white dark:border-dark-color z-10"
      : "absolute -left-5 top-1/2 -translate-y-1/2 -translate-x-full w-2.5 h-2.5 bg-red-700 rounded-full border-2 border-white dark:border-dark-color z-10";

  const leaves = mobile
    ? "mt-2 ml-1.5 border-l-2 border-sakura pl-3 space-y-2"
    : isLeft
      ? "mt-2 mr-1 border-r-2 border-sakura pr-3 space-y-2"
      : "mt-2 ml-1 border-l-2 border-sakura pl-3 space-y-2";

  return (
    <div className="relative w-full">
      {/* Provider node on a twig from the trunk */}
      <div className="relative">
        <div className={twig} />
        <div className={nodeDot} />
        <div className={`flex ${isLeft ? "justify-end" : "justify-start"}`}>
          <span className={`inline-block text-xs px-2.5 py-1 rounded-full font-[Dosis] font-bold ${institutionBadge(institution)}`}>
            {providerLabel(institution)} · {institution}
          </span>
        </div>
      </div>

      {/* Certifications hanging off the branch like leaves */}
      <div className={leaves}>
        {certs.map((cert, idx) => (
          <CertCard key={idx} cert={cert} />
        ))}
      </div>
    </div>
  );
};

const Education = () => {
  const years = [...new Set(education.map(e => e.year))];

  return (
    <>
      {/* Tree Timeline */}
      <div className="col-span-4 md:col-start-2 md:col-span-3 m-2 border border-solid border-sakura-light rounded-lg p-4 md:p-6">
        <span className="font-extrabold text-2xl font-[Dosis] block mb-1">
          Academic &amp; Certification <span className="text-red-700">Timeline</span>
        </span>
        <hr className="border-t-4 border-red-700 mb-8 w-10" />

        {/* ── DESKTOP TREE (md+) ── */}
        <div className="hidden md:block relative">
          {/* Center vertical trunk */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-sakura z-0" />

          {years.map((year, yearIdx) => {
            const items = education.filter(e => e.year === year);
            const groups = groupByInstitution(items);
            // Distribute branches: even-index → left, odd-index → right
            const left  = groups.filter((_, i) => i % 2 === 0);
            const right = groups.filter((_, i) => i % 2 !== 0);
            // Single branch: put on alternating side based on year position
            const singleOnRight = left.length > 0 && right.length === 0 && yearIdx % 2 !== 0;

            return (
              <div key={year} className="relative mb-6">
                {/* Year badge in the center */}
                <div className="flex justify-center mb-4 relative z-10">
                  <div className="bg-red-700 text-white px-5 py-1.5 rounded-full font-[Dosis] font-extrabold text-base shadow-lg">
                    {year}
                  </div>
                </div>

                <div className="grid grid-cols-[1fr_32px_1fr] items-start gap-0">
                  {/* Left branches */}
                  <div className="flex flex-col items-end gap-4 pr-2">
                    {(!singleOnRight ? left : []).map(([institution, certs]) => (
                      <ProviderBranch key={institution} institution={institution} certs={certs} side="left" />
                    ))}
                  </div>

                  {/* Center spacer (the trunk is absolute, this just holds width) */}
                  <div className="w-8" />

                  {/* Right branches */}
                  <div className="flex flex-col items-start gap-4 pl-2">
                    {(singleOnRight ? left : right).map(([institution, certs]) => (
                      <ProviderBranch key={institution} institution={institution} certs={certs} side="right" />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── MOBILE single-column (< md) ── */}
        <div className="md:hidden relative">
          <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-sakura" />
          {years.map((year) => {
            const items = education.filter(e => e.year === year);
            const groups = groupByInstitution(items);
            return (
              <div key={year} className="relative mb-2">
                <div className="relative pl-10 mb-2">
                  <div className="absolute left-0 top-1 w-6 h-6 bg-red-700 rounded-full flex items-center justify-center z-10">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-red-700 font-extrabold font-[Dosis] text-base">{year}</span>
                </div>
                <div className="pl-10 space-y-3 mb-4">
                  {groups.map(([institution, certs]) => (
                    <ProviderBranch key={institution} institution={institution} certs={certs} side="left" mobile />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Core Skills */}
      <div className="col-span-4 md:col-start-2 md:col-span-3 m-2 border border-solid border-sakura-light rounded-lg p-5">
        <span className="font-extrabold text-2xl font-[Dosis] block mb-1">
          Core <span className="text-red-700">Skills</span>
        </span>
        <hr className="border-t-4 border-red-700 mb-6 w-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { category: "Cloud & Infrastructure", skills: ["AWS (EC2, S3, VPC, IAM, CloudWatch)", "Terraform / CloudFormation", "Docker & Docker Compose", "Kubernetes (KCNA)", "Linux System Administration"] },
            { category: "Development", skills: ["JavaScript, PHP, Laravel, Next.js", "Python, Bash scripting", "REST API design", ".NET Backend", "WordPress"] },
            { category: "DevOps & Automation", skills: ["Jenkins, GitHub Actions", "Git & GitHub", "CI/CD Pipelines", "AWS Systems Manager", "Virtualization (VMware, Hyper-V, KVM)"] },
            { category: "Databases & Security", skills: ["MySQL, PostgreSQL, SQLite", "Database schema design", "AWS RDS", "VPN / TLS / IAM", "SELinux / Firewall rules"] },
          ].map((group, idx) => (
            <div key={idx} className="glassmorphic-container p-4 rounded-xl border border-sakura-light hover:border-red-700 transition-colors duration-300">
              <h3 className="font-bold font-[Dosis] text-sm md:text-base mb-3 text-gray-900 dark:text-white">{group.category}</h3>
              <ul className="space-y-1">
                {group.skills.map((skill, sidx) => (
                  <li key={sidx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 font-[Dosis]">
                    <div className="w-1.5 h-1.5 bg-red-700 rounded-full flex-shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Education;
