import React from "react";
import { GraduationCap, BookOpen, Cpu } from "lucide-react";
import { education } from "../data/profile";
export default function About({ open }) {
  return (
    <>
      <section id="about" className="wrap split">
        <div className="reveal">
          <small>06 / ABOUT</small>
          <h2>
            Behind the <em>code</em>
          </h2>
          <p>
            I started in electronics, curious about how devices communicate.
            These days I’m more interested in how software services talk to each
            other.
          </p>
          <p>
            On ShareUp, that meant thinking through what should happen to a
            listing when an owner approves a rental. I like following a feature
            all the way from the button to the database.
          </p>
        </div>
        <div className="timeline reveal">
          {education.map(([degree, school, year], i) => {
            const Icon = [GraduationCap, BookOpen, Cpu][i];
            return (
              <div key={year}>
                <Icon />
                <div>
                  <b>{degree}</b>
                  <p>{school}</p>
                </div>
                <time>{year}</time>
              </div>
            );
          })}
        </div>
      </section>
      <section id="resume" className="wrap band">
        <div className="between cvrow">
          <div>
            <small>07 / RÉSUMÉ</small>
            <h2>
              Ready to <em>join.</em>
            </h2>
            <p className="sub">
              Delhi, India · Open to relocation and remote roles
            </p>
          </div>
          <div className="actions">
            <button className="pill glass" onClick={() => open("resume")}>
              Preview
            </button>
            <a href="/Harsh-Resume.pdf" className="pill blue download" download>
              Download PDF ↓
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
