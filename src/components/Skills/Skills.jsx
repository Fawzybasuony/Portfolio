import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaNodeJs,
  FaReact,
  FaGithub,
  FaAws,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiFirebase,
  SiNextdotjs,
  SiShadcnui,
  SiTypescript,
  SiRedux,
  SiExpress,
  SiSupabase,
  SiMui,
  SiReactquery,
  SiFramer,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiMongodb,
  SiDocker,
  SiZod,
  SiReacthookform,
  SiThreedotjs,
  SiSwagger,
  SiVitest,
  SiAxios,
  SiJsonwebtokens,
  SiGithubactions,
  SiPostman,
} from "react-icons/si";

const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React.js", icon: <FaReact />, color: "#61dafb" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "#f4f4f5" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178c6" },
      { name: "JavaScript", icon: <FaJs />, color: "#f7df1e" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38bdf8" },
      { name: "Shadcn UI", icon: <SiShadcnui />, color: "#e4e4e7" },
      { name: "Material UI", icon: <SiMui />, color: "#007fff" },
      { name: "Framer Motion", icon: <SiFramer />, color: "#d946ef" },
      { name: "Three.js", icon: <SiThreedotjs />, color: "#e4e4e7" },
      { name: "HTML5", icon: <FaHtml5 />, color: "#f97316" },
      { name: "CSS3", icon: <FaCss3Alt />, color: "#3b82f6" },
      { name: "Bootstrap", icon: <FaBootstrap />, color: "#a855f7" },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    items: [
      { name: "Node.js", icon: <FaNodeJs />, color: "#22c55e" },
      { name: "NestJS", icon: <SiNestjs />, color: "#e0234e" },
      { name: "Express.js", icon: <SiExpress />, color: "#e4e4e7" },
      { name: "JWT & RBAC", icon: <SiJsonwebtokens />, color: "#fb7185" },
      { name: "Swagger / OpenAPI", icon: <SiSwagger />, color: "#85ea2d" },
      { name: "Zod", icon: <SiZod />, color: "#60a5fa" },
    ],
  },
  {
    id: "database",
    label: "Database & Cloud",
    items: [
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#38bdf8" },
      { name: "Prisma & RLS", icon: <SiPrisma />, color: "#e4e4e7" },
      { name: "MongoDB", icon: <SiMongodb />, color: "#4ade80" },
      { name: "Supabase", icon: <SiSupabase />, color: "#3ecf8e" },
      { name: "Firebase", icon: <SiFirebase />, color: "#f59e0b" },
      { name: "AWS S3", icon: <FaAws />, color: "#fb923c" },
      { name: "Docker", icon: <SiDocker />, color: "#2496ed" },
      { name: "GitHub Actions", icon: <SiGithubactions />, color: "#60a5fa" },
    ],
  },
  {
    id: "tools",
    label: "State & Tools",
    items: [
      { name: "Redux Toolkit", icon: <SiRedux />, color: "#a78bfa" },
      { name: "TanStack Query", icon: <SiReactquery />, color: "#ff4154" },
      { name: "React Hook Form", icon: <SiReacthookform />, color: "#ec5990" },
      { name: "Axios", icon: <SiAxios />, color: "#818cf8" },
      { name: "Vitest", icon: <SiVitest />, color: "#a3e635" },
      { name: "Git & GitHub", icon: <FaGithub />, color: "#f4f4f5" },
      { name: "Postman", icon: <SiPostman />, color: "#fb923c" },
    ],
  },
];

const filterTabs = [
  { id: "all", label: "All" },
  ...skillGroups.map((group) => ({ id: group.id, label: group.label })),
];

export default function Skillss() {
  const [activeTab, setActiveTab] = useState("all");

  const visibleGroups =
    activeTab === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeTab);

  return (
    <section id="skills">
      <div className="skils_all">
        <h2 className="section-title">Skills</h2>

        <div className="skills-tabs" role="tablist" aria-label="Skill categories">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`skills-tab ${isActive ? "active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsActiveTab"
                    className="skills-tab-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="skills-tab-label">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="skills-groups">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="skills-groups-inner"
            >
              {visibleGroups.map((group) => (
                <div key={group.id} className="skills-group">
                  {activeTab === "all" && (
                    <h3 className="skills-group-title">{group.label}</h3>
                  )}
                  <div className="skills-chip-list">
                    {group.items.map((skill) => (
                      <div key={skill.name} className="skill-chip">
                        <span
                          className="skill-chip-icon"
                          style={{ color: skill.color }}
                          aria-hidden="true"
                        >
                          {skill.icon}
                        </span>
                        <span className="skill-chip-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}