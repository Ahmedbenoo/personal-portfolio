"use client";

import { Mortarboard } from "react-bootstrap-icons";
import { ScrollReveal } from "./ScrollReveal";

const education = [
  {
    years: "2015 — 2019",
    degree: "Bachelor's degree in Computer Science",
    school: "The Higher Institute of Computer Science and Information Systems",
  },
];

export const Education = () => {
  return (
    <section className="education" id="education">
      <div className="container">
        <ScrollReveal animation="reveal-fade-up">
          <div className="education-header">
            <h2>Education</h2>
            <p>Academic background in computer science.</p>
          </div>
        </ScrollReveal>

        <div className="education-list">
          {education.map((item) => (
            <ScrollReveal key={item.degree} animation="reveal-fade-up" className="education-card">
              <span className="education-icon" aria-hidden="true">
                <Mortarboard size={26} />
              </span>
              <div>
                <span className="education-years">{item.years}</span>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
