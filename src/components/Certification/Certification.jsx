import React from "react";
import "./Certification.css";

function Certification({ name, field, link }) {
  return (
    <div className="certification-card">
      <div className="certification-icon">🏆</div>

      <h2>{name}</h2>
      <p>{field}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="certificate-link"
      >
        View Certificate ↗
      </a>
    </div>
  );
}

export default Certification;