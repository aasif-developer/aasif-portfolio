
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  Send,
} from "lucide-react";

import contactInfo from "./contactData";
import "./contact.css";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(
      `Hi Aasif,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
    );

    window.location.href =
      `mailto:${contactInfo.email}?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <span className="contact-eyebrow">
          GET IN TOUCH
        </span>

        <h1>
          Let's Connect<span>.</span>
        </h1>

        <p>
          Have an opportunity, an interesting project or just
          want to connect? I'd love to hear from you.
        </p>
      </section>

      {/* Contact content */}
      <section className="contact-section">
        <div className="contact-info">
          <span className="contact-section-label">
            CONTACT DETAILS
          </span>

          <h2>Let's start a conversation.</h2>

          <p className="contact-info-description">
            I'm open to discussing software development
            opportunities, collaborations and interesting ideas.
          </p>

          <div className="contact-methods">
            <a
              href={`mailto:${contactInfo.email}`}
              className="contact-method"
            >
              <span className="contact-method-icon">
                <Mail size={21} />
              </span>

              <span className="contact-method-content">
                <small>Email</small>
                <strong>{contactInfo.email}</strong>
              </span>

              <ArrowUpRight size={18} />
            </a>

            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
              className="contact-method"
            >
              <span className="contact-method-icon">
                <Phone size={21} />
              </span>

              <span className="contact-method-content">
                <small>Phone</small>
                <strong>{contactInfo.phone}</strong>
              </span>

              <ArrowUpRight size={18} />
            </a>

            <div className="contact-method">
              <span className="contact-method-icon">
                <MapPin size={21} />
              </span>

              <span className="contact-method-content">
                <small>Location</small>
                <strong>{contactInfo.location}</strong>
              </span>
            </div>
          </div>

          <div className="contact-socials">
            <span>FIND ME ON</span>

            <div className="contact-social-links">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={21} />
              </a>

              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={21} />
              </a>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="contact-form-container">
          <div className="contact-form-heading">
            <h2>Send me a message.</h2>
            <p>Fill in the details below to get in touch.</p>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">
                  Your Email
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">
                Subject
              </label>

              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What is this regarding?"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
              />
            </div>

            <button
              type="submit"
              className="button button-primary contact-submit"
            >
              Send Message <Send size={17} />
            </button>
          </form>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="contact-cta">
        <p>THANK YOU FOR VISITING</p>

        <h2>That's a little about my journey.</h2>

        <Link to="/" className="button button-primary">
          Back to Home <span>↑</span>
        </Link>
      </section>
    </main>
  );
}

export default Contact;
