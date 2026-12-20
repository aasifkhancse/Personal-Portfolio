import React from "react";
import Certification from "../components/Certification/Certification.jsx";
import "./Achievement.css";

const achievements = [
  {
    name: "Motion Cut",
    field: "Python Programming Intern",
    link: "https://drive.google.com/file/d/19yPv87Sw1DdLI5JnmAacgW0B83n8KEjw/view",
  },
  {
    name: "TechSimPlus Learnings",
    field: "Python With Data Science & Image Processing",
    link: "https://drive.google.com/file/d/1kw9WSjvmONT56rCiK2_737JaS8svNC2E/view?usp=drivesdk",
  },
  {
    name: "CodSoft",
    field: "Machine Learning ",
    link: "https://drive.google.com/file/d/1Cfs6k6NiZ07pTtsOma_l_WuNE9Uvfe27/view",
  },
];

function Achievement() {
  return (
    <section className="achievement-section" id="achievements">
      <h1 className="achievement-title">Achievements</h1>

      <div className="achievement-grid">
        {achievements.map((item) => (
          <Certification
            key={item.name}
            name={item.name}
            field={item.field}
            link={item.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Achievement;