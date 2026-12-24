import React from "react";
import ProjectCard from "../components/ProjectCard/ProjectCard.jsx";
import "./Project.css";

const projects = [
  {
    title: "AI-Powered Code Editor – Agentic IDE",
    description:
      "An AI-powered agentic IDE featuring intelligent code editing, automated debugging, and AI-assisted developer workflows.",
    image: "https://placehold.co/600x400/0d141d/2dd4bf?text=Agentic+IDE",
    tech: ["JavaScript", "AI Agents", "Generative AI"],
    live: "",
    github: "https://github.com/aasifkhancse/AI-Powered-Code-Editor-Agentic-IDE",
  },
  {
    title: "AI Automation Platform",
    description:
      "A full-stack AI automation platform featuring custom AI agents, intelligent workflow orchestration, LangGraph, and MCP integration.",
    image: "https://placehold.co/600x400/0d141d/2dd4bf?text=AI+Automation",
    tech: ["MERN Stack", "LangGraph", "MCP", "AI Agents"],
    live: "",
    github: "https://github.com/aasifkhancse/Al-Automation-Platform",
  },
  {
    title: "Customer Churn Prediction",
    description:
      "A machine learning application that predicts customer churn using data preprocessing, exploratory data analysis, and LightGBM with a Streamlit interface.",
    image: "https://placehold.co/600x400/0d141d/2dd4bf?text=Customer+Churn",
    tech: ["Python", "Machine Learning", "LightGBM", "Streamlit"],
    live: "https://customer-churn-prediction-3bqc.onrender.com",
    github: "https://github.com/aasifkhancse/Customer-Churn-Prediction",
  },
  {
    title: "Loan Approval Prediction",
    description:
      "A machine learning system that predicts loan approval using applicant financial information, feature engineering, and classification models.",
    image: "https://placehold.co/600x400/0d141d/2dd4bf?text=Loan+Approval",
    tech: ["Python", "Pandas", "Machine Learning", "EDA"],
    live: "https://loan-approval-fgoe.onrender.com",
    github: "https://github.com/aasifkhancse/Loan-Approval.git",
  },
  {
    title: "SMS Spam Detection",
    description:
      "An NLP-based machine learning model that classifies SMS messages as spam or legitimate using TF-IDF and Multinomial Naive Bayes.",
    image: "https://placehold.co/600x400/0d141d/2dd4bf?text=SMS+Spam+Detection",
    tech: ["Python", "NLP", "TF-IDF", "Naive Bayes"],
    live: "https://sms-spam-detection-hlno.onrender.com",
    github: "https://github.com/aasifkhancse/Sms-Spam-Detection",
  },
];

function Project() {
  return (
    <section className="projects-section" id="projects">
      <h1 className="projects-title">My Projects</h1>

      <p className="projects-subtitle">
        Explore my latest projects and developments.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Project;