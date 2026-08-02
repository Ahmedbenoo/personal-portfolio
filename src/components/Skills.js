import {
  CodeSlash,
  Phone,
  Diagram3,
  CloudDownload,
  Palette,
  Tools,
} from "react-bootstrap-icons";
import html5 from "../assets/img/html-5.png";
import css3 from "../assets/img/css-3.png";
import bootstrap from "../assets/img/bootstrap.png";
import tailwind from "../assets/img/tailwind.svg";
import json from "../assets/img/json.png";
import javascript from "../assets/img/js.png";
import react from "../assets/img/atom.png";
import redux from "../assets/img/redux.png";
import responsiveDesign from "../assets/img/responsive-design.svg";
import monday from "../assets/img/monday.svg";
import colorSharp from "../assets/img/color-sharp.png";
import { ScrollReveal } from "./ScrollReveal";
import "../App.css";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const SIMPLE = "https://cdn.simpleicons.org";

const skillCategories = [
  {
    title: "Frontend Core",
    icon: CodeSlash,
    skills: [
      { name: "React.js", icon: react },
      { name: "Next.js", icon: `${SIMPLE}/nextdotjs/ffffff` },
      { name: "TypeScript", icon: `${SIMPLE}/typescript/3178C6` },
      { name: "JavaScript (ES6+)", icon: javascript },
      { name: "HTML5", icon: html5 },
      { name: "CSS3", icon: css3 },
    ],
  },
  {
    title: "Mobile Development",
    icon: Phone,
    skills: [
      { name: "React Native (Basic)", icon: `${DEVICON}/reactnative/reactnative-original.svg` },
      { name: "Expo Go", icon: `${SIMPLE}/expo/FFFFFF` },
      { name: "React Navigation", icon: react },
    ],
  },
  {
    title: "State Management",
    icon: Diagram3,
    skills: [
      { name: "React Context API", icon: react },
      { name: "Redux Toolkit", icon: redux },
      { name: "Zustand", icon: `${DEVICON}/zustand/zustand-original.svg` },
      { name: "TanStack Query", icon: `${SIMPLE}/reactquery/FF4154` },
    ],
  },
  {
    title: "Data Fetching",
    icon: CloudDownload,
    skills: [
      { name: "RESTful APIs", icon: `${SIMPLE}/swagger/85EA2D` },
      { name: "JSON", icon: json },
      { name: "AJAX", icon: javascript },
      { name: "Axios", icon: `${SIMPLE}/axios/5A29E4` },
      { name: "Fetch API", icon: `${SIMPLE}/mozilla/ffffff` },
    ],
  },
  {
    title: "UI & Styling",
    icon: Palette,
    skills: [
      { name: "Responsive Design", icon: responsiveDesign },
      { name: "Bootstrap", icon: bootstrap },
      { name: "Tailwind CSS", icon: tailwind },
      { name: "Shadcn UI", icon: `${SIMPLE}/radixui/ffffff` },
      { name: "Ant Design", icon: `${DEVICON}/antdesign/antdesign-original.svg` },
      { name: "Figma", icon: `${SIMPLE}/figma/F24E1E` },
    ],
  },
  {
    title: "Methodologies & Tools",
    icon: Tools,
    skills: [
      { name: "Git / GitHub", icon: `${SIMPLE}/github/ffffff` },
      { name: "Vite", icon: `${DEVICON}/vite/vite-original.svg` },
      { name: "Webpack", icon: `${DEVICON}/webpack/webpack-original.svg` },
      { name: "Agile / Scrum", icon: `${SIMPLE}/atlassian/0052CC` },
      { name: "Slack", icon: `${DEVICON}/slack/slack-original.svg` },
      { name: "Jira", icon: `${DEVICON}/jira/jira-original.svg` },
      { name: "Monday", icon: monday },
    ],
  },
];

export const Skills = () => {
  return (
    <section className="skill" id="skills">
      <div className="container">
        <ScrollReveal animation="reveal-fade-up">
          <div className="skills-header">
            <h2>Technical Skills</h2>
            <p>
              Frontend developer with 5+ years of experience building
              responsive, high-quality web applications with clean,
              maintainable code.
            </p>
          </div>
        </ScrollReveal>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <ScrollReveal
                key={category.title}
                animation="reveal-fade-up"
                delay={index * 90}
                className="skill-category-card"
              >
                <div className="skill-category-header">
                  <span className="skill-category-icon">
                    <CategoryIcon size={22} />
                  </span>
                  <h3>{category.title}</h3>
                </div>
                <div className="skill-chips">
                  {category.skills.map((skill) => (
                    <div className="skill-chip" key={skill.name}>
                      <img
                        src={skill.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        width="22"
                        height="22"
                      />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
      <img
        className="background-image-left"
        src={colorSharp}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
    </section>
  );
};
