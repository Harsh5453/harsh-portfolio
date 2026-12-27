import React from "react";
export default function ResumePreview() {
  return (
    <>
      <a className="pill blue download" href="/Harsh-Resume.pdf" download>
        Download PDF ↓
      </a>
      <div className="cv">
        <h2>Harsh</h2>
        <b>Java Backend Developer · Delhi, India</b>
        <p>
          <a href="mailto:harsh05602@gmail.com">harsh05602@gmail.com</a> ·{" "}
          <a href="https://www.linkedin.com/in/harsh-92344722b/">LinkedIn</a> ·{" "}
          <a href="https://github.com/Harsh5453">GitHub</a> ·{" "}
          <a href="https://leetcode.com/u/Harsh0021/">LeetCode</a>
        </p>
        <h3>Profile</h3>
        <p>
          PG-DAC graduate with hands-on experience building REST APIs, securing
          endpoints with Spring Security and connecting React applications to
          Java services. Available to join immediately.
        </p>
        <h3>Technical skills</h3>
        <p>
          <b>Backend</b> · Java, Spring Boot, Spring MVC, Spring Security,
          Hibernate/JPA, JDBC, JWT
          <br />
          <b>Data and web</b> · SQL, MySQL, MongoDB, JavaScript, React, HTML,
          CSS
          <br />
          <b>Tools</b> · Git, GitHub, Maven, Postman, Docker
          <br />
          <b>Foundations</b> · Object-oriented programming, data structures,
          algorithms, DBMS
        </p>
        <h3>Selected projects</h3>
        <b>ShareUp · Peer-to-peer rental platform</b> ·{" "}
        <a href="https://github.com/Harsh5453/ShareUp">Source</a> ·{" "}
        <a href="https://share-up-roan.vercel.app/">Demo</a>
        <ul>
          <li>
            Built a rental platform in a three-person team, separating
            authentication, listings and rental requests into Spring Boot
            services.
          </li>
          <li>
            Implemented role-based API access with JWT and Spring Security. Used
            JPA with MySQL for accounts and MongoDB for item and rental records.
          </li>
          <li>
            Connected React screens to REST endpoints for rental approval,
            photo-based returns and ratings. Tested endpoints using Postman and
            containerized backend services with Docker.
          </li>
        </ul>
        <b>GymOS · Gym management prototype</b> ·{" "}
        <a href="https://gymos-beta-eight.vercel.app/">Demo</a>
        <p>
          Built a React prototype for membership plans, check-ins and payments.
          Added an interactive floor map to show equipment availability.
        </p>
        <b>LeadVexa · AI receptionist concept</b> ·{" "}
        <a href="https://lead-vexa.vercel.app/">Demo</a>
        <p>
          Created a React lead pipeline with sample enquiries and an interactive
          calculator for exploring the value of recovered calls.
        </p>
        <h3>Education</h3>
        <p>
          <b>PG-DAC</b> · C-DAC Noida · 2025–2026 · 74.13%
          <br />
          <b>B.Tech, Electronics and Communication</b> · MAIT, Delhi · 2021–2024
          · 77.8%
          <br />
          <b>Diploma, Electronics and Communication</b> · Pusa Institute of
          Technology · 2018–2021 · 81.5%
        </p>
      </div>
    </>
  );
}
