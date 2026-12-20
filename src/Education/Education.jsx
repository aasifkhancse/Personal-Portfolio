import React from "react";
import "./Education.css";

const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering (AIML)",
    institute: "Jai Narain College of Technology ",
    year: "2022 - 2026",
    status: "Completed",
    score: "CGPA: 7.5",
    icon: "🎓",
  },
  {
    degree: "Intermediate (12th)",
    field: "Science",
    institute: "Shivam Public School",
    year: "2021 - 2022",
    status: "Completed",
    score: "75%",
    icon: "📚",
  },
  {
    degree: "Matriculation (10th)",
    field: "Secondary Education",
    institute: "Moulana Azad Urdu High School ",
    year: "2019 - 2020",
    status: "Completed",
    score: "66%",
    icon: "🏫",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-header">
        <h1>Education</h1>
        <div className="education-underline"></div>
        <p>My academic journey and qualifications</p>
      </div>

      <div className="education-container">
        {education.map((edu, index) => (
          <div
            className="education-item"
            key={edu.degree}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="education-icon">
              {edu.icon}
            </div>

            <div className="education-card">
              <div className="education-card-top">
                <span className="education-status">
                  <span className="status-dot"></span>
                  {edu.status}
                </span>
              </div>

              <h2>{edu.degree}</h2>
              <h3>{edu.field}</h3>

              <div className="education-details">
                <p>🏫 {edu.institute}</p>
                <p>📅 {edu.year}</p>
              </div>

              <span className="education-score">
                {edu.score}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;