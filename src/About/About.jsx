import React from "react";
import "./About.css";
import profile from "../assets/hero.png";

const services = [
  { icon: "💻", title: "Full Stack Web Development" },
  { icon: "🧠", title: "Machine Learning & Deep Learning" },
  { icon: "🤖", title: "Generative AI & Agentic AI" },
  { icon: "✨", title: "LLM & AI Application Development" },
  { icon: "⚙️", title: "REST API Development" },
  { icon: "☁️", title: "Cloud & Deployment" },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-header">
          <span className="about-badge">Get to know me</span>
          <h1>About <span>Me</span></h1>
          <div className="about-line"></div>
          <h3>Full Stack Developer | Software Developer |AI/ML Enthusiast</h3>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              Hi, I'm <strong>Aasif Khan</strong>, a passionate
              developer with a strong interest in Full Stack
              Development, Artificial Intelligence, Machine
              Learning, and Generative AI.
            </p>

            <p>
              I enjoy building modern, responsive web applications
              and intelligent AI-powered solutions. I work with
              technologies like React, Next.js, Node.js, Python,
              TensorFlow, and LangChain.
            </p>

            <p>
              I'm constantly learning new technologies, solving
              real-world problems, and improving my development skills.
            </p>

            <p>
              My goal is to build innovative, scalable, and
              user-friendly digital experiences.
            </p>
          </div>

          <div className="about-image">
            <img src={profile} alt="Aasif Khan" />
          </div>
        </div>

        <div className="services-section">
          <h2 className="section-title">
            What <span>I Do</span>
          </h2>

          <div className="services-grid">
            {services.map((service) => (
              <div className="service-card" key={service.title}>
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
              </div>
            ))}
          </div>
        </div>

        <div className="goal-card">
          <div className="goal-icon">🎯</div>
          <div className="goal-content">
            <h2>My Goal</h2>
            <p>
              To become a skilled software engineer and AI
              developer, building intelligent applications
              that solve real-world challenges.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;