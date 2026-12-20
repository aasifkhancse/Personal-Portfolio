import React, { useState } from "react";
import {
  Mail,
  MapPin,
  User,
  Send,
  MessageSquare,
  Briefcase,
} from "lucide-react";

import "./Contact.css";

const Contact = () => {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://formspree.io/f/xnpvgnpp",
        {
          method: "POST",
          body: data,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-title">
        <h1>
          Get in <span>Touch</span>
        </h1>
        <p>
          Let's connect and build something amazing together.
        </p>
      </div>

      <div className="contact-container">
        {/* Contact Information */}
        <div className="contact-info">
          <h2>Contact Information</h2>

          <h3>Aasif Khan</h3>

          <p className="contact-role">
            Full Stack Developer | AI/ML Engineer
          </p>

          <p className="contact-description">
            I'm a passionate Full Stack Developer and AI/ML
            enthusiast. I'm open to internships, job opportunities,
            freelance projects, and collaborations. Feel free to
            reach out!
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <div className="contact-icon">
                <User size={21} />
              </div>
              <div>
                <small>Name</small>
                <p>Aasif Khan</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Briefcase size={21} />
              </div>
              <div>
                <small>Role</small>
                <p>Full Stack Developer | AI/ML Engineer</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <MapPin size={21} />
              </div>
              <div>
                <small>Location</small>
                <p>Bengaluru, India</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Mail size={21} />
              </div>
              <div>
                <small>Email : </small>
                <a href="mailto:aasif.khan.cse@gmail.com">
                  aasif.khan.cse@gmail.com
                </a>
              </div>
            </div>
          </div>

          <h3 className="social-heading">Connect With Me</h3>

          <div className="contact-socials">
            {/* GitHub */}
            <a
              href="https://github.com/aasifkhancse"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 19c-4 1.3-4-2-5-2.5" />
                <path d="M15 22v-3.3a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 7a4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a13 13 0 0 0-6 0C6.5 3.4 5.5 3.7 5.5 3.7A4.4 4.4 0 0 0 5.4 7 4.7 4.7 0 0 0 4.1 10.4c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V22" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/aasifkhan05"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="3" />
                <path d="M7 10v7" />
                <path d="M11 17v-7" />
                <path d="M11 13a3 3 0 0 1 6 0v4" />
                <circle cx="7" cy="7" r="1" />
              </svg>
            </a>

            {/* Email */}
            <a
              href="mailto:aasif.khan.cse@gmail.com"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-card">
          <div className="form-heading">
            <MessageSquare size={26} />
            <h2>Send a Message</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="Enter message subject"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
              />
            </div>

            <button
              className="send-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={19} />
            </button>

            {status === "success" && (
              <p className="form-success" role="status">
                Message sent successfully!
              </p>
            )}

            {status === "error" && (
              <p className="form-error" role="alert">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;