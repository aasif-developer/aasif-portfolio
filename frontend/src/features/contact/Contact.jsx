
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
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

        {/* Contact information */}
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

            {/* Email */}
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

            {/* Phone */}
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

            {/* Location */}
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

          {/* Social links */}
          <div className="contact-socials">
            <span>FIND ME ON</span>

            <div className="contact-social-links">

              {/* GitHub */}
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="21"
                  height="21"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.69 2.09 3.13 1.59.1-.73.39-1.23.71-1.51-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.28-2.6 5.23-5.08 5.5.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="21"
                  height="21"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.63a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.63 0-1.88 1.27-1.88 2.57V19h-3V9h2.88v1.37h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.74 2 3.74 4.6Z" />
                </svg>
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
                  autoComplete="name"
                  maxLength={80}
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
                  autoComplete="email"
                  maxLength={120}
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
                maxLength={120}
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
                maxLength={2000}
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
