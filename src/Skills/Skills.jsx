import React from "react";
import Card from "../components/Card/Card.jsx";
import "./Skills.css";

const skills = [
  {
    title: "Programming",
    icon: "⌨",
    items: [
      { name: "C", percent: 88 },
      { name: "C++", percent: 88 },
      { name: "Java", percent: 82 },
      { name: "Python", percent: 90 },
      { name: "JavaScript", percent: 85 },
    ],
  },
  {
    title: "AI & ML",
    icon: "🧠",
    items: [
      { name: "Machine Learning", percent: 90 },
      { name: "Deep Learning", percent: 85 },
      { name: "Generative AI", percent: 92 },
      { name: "Agentic AI", percent: 90 },
      { name: "LLMs", percent: 88 },
      { name: "Prompt Engineering", percent: 85 },
    ],
  },
  {
    title: "Full Stack Development",
    icon: "🌐",
    items: [
      { name: "HTML", percent: 92 },
      { name: "CSS", percent: 88 },
      { name: "React.js", percent: 90 },
      { name: "Next.js", percent: 82 },
      { name: "Node.js", percent: 85 },
    ],
  },
  {
    title: "Data Analytics",
    icon: "📊",
    items: [
      { name: "NumPy", percent: 88 },
      { name: "Pandas", percent: 90 },
      { name: "Matplotlib", percent: 85 },
      { name: "Seaborn", percent: 90 },
    ],
  },
  {
    title: "Database",
    icon: "🗄️",
    items: [
      { name: "SQL", percent: 90 },
      { name: "MongoDB", percent: 95 },
    ],
  },
  {
    title: "AI Frameworks",
    icon: "🤖",
    items: [
      { name: "LangChain", percent: 90 },
      { name: "LangGraph", percent: 85 },
      { name: "AI Agents", percent: 92 },
      { name: "RAG", percent: 88 },
      { name: "MCP", percent: 88 },
    ],
  },
  {
    title: "Tools & Cloud",
    icon: "🔧",
    items: [
      { name: "Git & GitHub", percent: 92 },
      { name: "VS Code", percent: 95 },
      { name: "Google Colab", percent: 95 },
      { name: "Docker", percent: 78 },
      { name: "AWS", percent: 80 },
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">

      <div className="skills-header">
        <span className="skills-tag">MY EXPERTISE</span>

        <h2>Technical Skills</h2>

        <p>
          Technologies, programming languages and tools
          I use to build intelligent applications.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <Card
            key={skill.title}
            title={skill.title}
            icon={skill.icon}
            items={skill.items}
          />
        ))}
      </div>

    </section>
  );
}

export default Skills;