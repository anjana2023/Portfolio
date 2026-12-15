"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa6";
import { SiAntdesign, SiBootstrap, SiClaude, SiCss, SiDocker, SiExpress, SiFastapi, SiGit, SiGithub, SiGithubactions, SiGithubcopilot, SiHtml5, SiJavascript, SiJsonwebtokens, SiMongodb, SiMui, SiMysql, SiNetlify, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiReactquery, SiRedux, SiShadcnui, SiTailwindcss, SiTypescript, SiVercel } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { TbAccessible, TbApi, TbArrowsShuffle, TbBolt, TbBrain, TbBrandOpenai, TbBug, TbBulb, TbChecklist, TbCloudUpload, TbCode, TbComponents, TbDatabase, TbDevices, TbEye, TbFileText, TbFlag, TbKey, TbLock, TbMessages, TbPuzzle, TbRefresh, TbRobot, TbRocket, TbSettingsAutomation, TbSparkles, TbTestPipe, TbUsers, TbWorld } from "react-icons/tb";
import { resume } from "@/content/resume";
import { Section } from "./Heading";

/** [icon, brand colour]. A skill without an entry gets a generic code icon. */
const ICONS: Record<string, [IconType, string?]> = {
  "JavaScript (ES6+)": [SiJavascript, "#f7df1e"], TypeScript: [SiTypescript, "#3178c6"], Python: [SiPython, "#4b8bbe"], HTML5: [SiHtml5, "#e34f26"], CSS3: [SiCss, "#8a5cf6"], Java: [FaJava],
  "React.js": [SiReact, "#61dafb"], "Next.js": [SiNextdotjs, "#ffffff"], "Tailwind CSS": [SiTailwindcss, "#38bdf8"], "Material UI": [SiMui, "#007fff"], "Ant Design": [SiAntdesign, "#1677ff"], Bootstrap: [SiBootstrap, "#9461fb"], "shadcn/ui": [SiShadcnui, "#ffffff"], "Responsive Web Design": [TbDevices], "Component-Based Architecture": [TbComponents],
  "Node.js": [SiNodedotjs, "#5fa04e"], "Express.js": [SiExpress, "#ffffff"], FastAPI: [SiFastapi, "#10b9a8"], "RESTful API Development": [TbApi], "JWT Authentication": [SiJsonwebtokens, "#fb015b"], "OAuth 2.0": [TbKey], "Role-Based Access Control (RBAC)": [TbLock],
  "Redux Toolkit": [SiRedux, "#9b6bdf"], Zustand: [TbBolt, "#f5b942"], "Context API": [SiReact, "#61dafb"], "TanStack Query": [SiReactquery, "#ff4154"],
  MongoDB: [SiMongodb, "#47a248"], PostgreSQL: [SiPostgresql, "#699eca"], MySQL: [SiMysql, "#5d9ec7"], "Database Design": [TbDatabase], "CRUD Operations": [TbRefresh], "Query Optimization": [TbRocket],
  "Claude Code": [SiClaude, "#d97757"], "GitHub Copilot": [SiGithubcopilot, "#ffffff"], "AI Coding Assistants": [TbRobot], "Prompt Engineering": [TbMessages], "AI-Assisted Code Generation": [TbSparkles], "Automated Test Generation": [TbTestPipe], "Code Refactoring": [TbArrowsShuffle],
  "OpenAI API": [TbBrandOpenai, "#ffffff"], "Large Language Model (LLM) Integration": [TbBrain], "Workflow Automation": [TbSettingsAutomation], "AI-Powered Application Features": [TbSparkles],
  "AWS (Basic)": [FaAws, "#ff9900"], "Microsoft Azure (Basic)": [VscAzure, "#3b9cff"], Docker: [SiDocker, "#2496ed"], Git: [SiGit, "#f05032"], GitHub: [SiGithub, "#ffffff"], "GitHub Actions": [SiGithubactions, "#2088ff"], "CI/CD Pipelines": [TbRefresh], "Application Deployment": [TbCloudUpload], Vercel: [SiVercel, "#ffffff"], Netlify: [SiNetlify, "#00c7b7"],
  "Agile Development": [TbRefresh], "Performance Optimization": [TbRocket], Debugging: [TbBug], "Cross-Browser Compatibility": [TbWorld], "Code Review": [TbEye], "Clean Code": [TbSparkles], "Software Testing": [TbChecklist], "Technical Documentation": [TbFileText],
  "Problem Solving": [TbPuzzle], "Analytical Thinking": [TbBrain], Communication: [TbMessages], "Team Collaboration": [TbUsers], Adaptability: [TbAccessible], "Feature Ownership": [TbFlag],
};

/** Built from the resume, so adding a skill there adds it here too. */
const GROUPS = resume.skills.map(([name, list]) => ({ name, skills: list.split(", ") }));

export function Skills() {
  const [current, setCurrent] = useState(0);
  const group = GROUPS[current];

  return (
    <Section id="skills" eyebrow={`${GROUPS.reduce((n, g) => n + g.skills.length, 0)} skills · ${GROUPS.length} genres`} title="My Skill Universe">
      <div className="grid gap-8 md:grid-cols-[18rem_minmax(0,1fr)]">
        <div role="group" aria-label="Skill categories" className="flex min-w-0 gap-2 overflow-x-auto md:flex-col">
          {GROUPS.map((g, i) => (
            <button key={g.name} aria-pressed={i === current} onClick={() => setCurrent(i)} className="flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded border-l-4 border-transparent px-4 py-2 text-left text-white/55 hover:bg-white/5 aria-pressed:border-brand aria-pressed:bg-gradient-to-r aria-pressed:from-brand/30 aria-pressed:to-transparent aria-pressed:text-white">
              <span className="font-display text-xl uppercase">{g.name}</span>
              <span className="rounded-full bg-white/10 px-2 text-[11px]">{g.skills.length}</span>
            </button>
          ))}
        </div>
        <ul key={group.name} className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {group.skills.map((skill, i) => {
            const [Icon, colour = "#ff4d5a"] = ICONS[skill] ?? [TbCode];
            return (
              <li key={skill} className="animate-rise" style={{ animationDelay: `${i * 50}ms` }}>
                <div style={{ "--c": colour } as React.CSSProperties} className="group relative flex h-full min-h-36 flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-panel p-4 text-center transition duration-300 hover:-translate-y-1.5 hover:border-(--c) hover:shadow-[0_10px_35px_-10px_var(--c)]">
                  <span aria-hidden className="absolute -top-10 size-28 rounded-full bg-(--c) opacity-10 blur-2xl transition group-hover:opacity-35" />
                  <Icon aria-hidden className="relative size-11 text-(--c) transition duration-300 group-hover:scale-115" />
                  <span className="relative text-sm font-semibold leading-tight">{skill}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}