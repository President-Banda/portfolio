import EducationTimeline from "./EducationTimeline";

export default function Education() {
  return (
    <>
      <EducationTimeline />

      {/* Core Skills */}
      <div className="portfolio-panel col-span-4 md:col-start-2 md:col-span-3 m-2 border border-solid border-sakura-light rounded-lg p-5">
        <span className="font-extrabold text-2xl font-display block mb-1">
          Core <span className="text-red-700 dark:text-sakura">Skills</span>
        </span>
        <hr className="border-t-4 border-red-700 dark:border-rose-400 mb-6 w-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { category: "Cloud & Infrastructure", skills: ["AWS (EC2, S3, VPC, IAM, CloudWatch)", "Terraform / CloudFormation", "Docker & Docker Compose", "Kubernetes (KCNA)", "Linux System Administration"] },
            { category: "Development", skills: ["JavaScript, PHP, Laravel, Next.js", "Python, Bash scripting", "REST API design", ".NET Backend", "WordPress"] },
            { category: "DevOps & Automation", skills: ["Jenkins, GitHub Actions", "Git & GitHub", "CI/CD Pipelines", "AWS Systems Manager", "Virtualization (VMware, Hyper-V, KVM)"] },
            { category: "Databases & Security", skills: ["MySQL, PostgreSQL, SQLite", "Database schema design", "AWS RDS", "VPN / TLS / IAM", "SELinux / Firewall rules"] },
          ].map((group, idx) => (
            <div key={idx} className="glassmorphic-container p-4 rounded-xl border border-sakura-light dark:border-[var(--night-line)] hover:border-red-700 dark:hover:border-rose-400 transition-colors duration-300">
              <h3 className="font-bold font-display text-sm md:text-base mb-3 text-gray-900 dark:text-white">{group.category}</h3>
              <ul className="space-y-1">
                {group.skills.map((skill, sidx) => (
                  <li key={sidx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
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
}
