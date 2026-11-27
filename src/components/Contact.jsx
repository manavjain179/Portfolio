import { useRef, useState } from "react";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { CONTACT, PROFILE } from "../constants";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable; the mailto link still works */
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <h2 className="contact__title">Get in touch</h2>
        <p className="contact__lede">Email is the fastest way to reach me.</p>
        <a className="contact__email" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <div className="contact__actions">
          <button type="button" className="btn" onClick={copy}>
            {copied ? "Copied" : "Copy email"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Email address copied" : ""}
          </span>
        </div>
        <dl className="contact__meta">
          <div><dt>Location</dt><dd>{CONTACT.address}</dd></div>
          <div><dt>Phone</dt><dd><a href={`tel:${CONTACT.phoneNo.replace(/[^\d+]/g, "")}`}>{CONTACT.phoneNo}</a></dd></div>
          <div>
            <dt>Elsewhere</dt>
            <dd className="contact__social">
              <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
              <a href={PROFILE.socials.instagram} target="_blank" rel="noopener noreferrer"><FaInstagram aria-hidden="true" /> Instagram</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default Contact;
