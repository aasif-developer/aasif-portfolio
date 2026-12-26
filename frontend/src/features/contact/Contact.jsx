import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight, Send } from "lucide-react";
import {
  geoOrthographic,
  geoPath,
  geoGraticule10,
  geoDistance,
} from "d3-geo";
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";

import contactInfo from "./contactData";
import "./contact.css";

const countries = feature(world, world.objects.countries);
const graticule = geoGraticule10();
const HOME = [79.28, 12.92]; // Melvisharam [longitude, latitude]
const TILT = -12;
const DEGREES_PER_SECOND = 30;

function Globe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const projection = geoOrthographic().clipAngle(90);
    const path = geoPath(projection, ctx);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let size = 0;
    let longitude = -HOME[0]; // start with India in front
    let frame = 0;
    let last = null;

    const draw = () => {
      if (!size) return;
      projection.rotate([longitude, TILT]);
      ctx.clearRect(0, 0, size, size);

      // Sphere outline
      ctx.beginPath();
      path({ type: "Sphere" });
      ctx.fillStyle = "rgba(243, 207, 138, 0.04)";
      ctx.fill();
      ctx.strokeStyle = "rgba(243, 207, 138, 0.75)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Faint grid
      ctx.beginPath();
      path(graticule);
      ctx.strokeStyle = "rgba(243, 207, 138, 0.1)";
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // Countries and borders
      ctx.beginPath();
      path(countries);
      ctx.strokeStyle = "rgba(243, 207, 138, 0.8)";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Home marker, only when it is on the front side
      if (geoDistance(HOME, [-longitude, -TILT]) < Math.PI / 2) {
        const [x, y] = projection(HOME);
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.strokeStyle = "#f3cf8a";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    };

    const tick = (now) => {
      if (last !== null) {
        longitude += ((now - last) / 1000) * DEGREES_PER_SECOND;
      }
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = null;
    };

    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      projection.translate([size / 2, size / 2]).scale(size / 2 - 2);
      draw();
    });
    resize.observe(canvas);

    // Animate only while the globe is on screen
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduceMotion) {
        if (!frame) frame = requestAnimationFrame(tick);
      } else {
        stop();
      }
    });
    visibility.observe(canvas.parentElement);

    return () => {
      stop();
      resize.disconnect();
      visibility.disconnect();
    };
  }, []);

  return (
    <div className="contact-globe" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const text = `Hi Aasif,\n\n${message}\n\nFrom: ${name}`;

    window.open(
      `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span className="contact-eyebrow">CONTACT</span>
        <h1>
          Let&apos;s Connect<span>.</span>
        </h1>
        <p>
          Have an opportunity, an interesting project or just want to connect?
          Send a message and it opens straight in WhatsApp.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-info">
          <div className="contact-info-inner">
            <span className="contact-section-label">GET IN TOUCH</span>
            <h2>Let&apos;s start a conversation.</h2>
            <p className="contact-info-description">
              I&apos;m open to discussing software development opportunities,
              collaborations and interesting ideas.
            </p>

            <div className="contact-methods">
              <a href={`mailto:${contactInfo.email}`} className="contact-method">
                <span className="contact-method-icon">
                  <Mail size={19} />
                </span>
                <span className="contact-method-content">
                  <small>Email</small>
                  <strong>{contactInfo.email}</strong>
                </span>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={`https://wa.me/${contactInfo.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method"
              >
                <span className="contact-method-icon">
                  <Phone size={19} />
                </span>
                <span className="contact-method-content">
                  <small>WhatsApp / Phone</small>
                  <strong>{contactInfo.phone}</strong>
                </span>
                <ArrowUpRight size={17} />
              </a>

              <div className="contact-method contact-method--static">
                <span className="contact-method-icon">
                  <MapPin size={19} />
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
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.69 2.09 3.13 1.59.1-.73.39-1.23.71-1.51-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.28-2.6 5.23-5.08 5.5.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                </a>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.63a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.63 0-1.88 1.27-1.88 2.57V19h-3V9h2.88v1.37h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.74 2 3.74 4.6Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <Globe />
        </div>

        <div className="contact-form-container">
          <div className="contact-form-heading">
            <h2>Send a message</h2>
            <p>
              Fill out the form and it opens directly in WhatsApp to{" "}
              <strong>{contactInfo.phone}</strong>.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">FULL NAME</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                maxLength={80}
                required
              />
            </div>

            <div className="contact-field contact-field--grow">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Type your message here..."
                maxLength={2000}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              <span>Send on WhatsApp</span>
              <Send size={16} />
            </button>
          </form>
        </div>
      </section>

      <section className="contact-cta">
        <p>THANK YOU FOR VISITING</p>
        <h2>That&apos;s a little about my journey.</h2>
        <Link to="/" className="button button-primary">
          Back to Home <span>↑</span>
        </Link>
      </section>
    </main>
  );
}

export default Contact;