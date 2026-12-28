import CinematicScene from "./CinematicScene";
import AnimatedHeading from "./AnimatedHeading";
import React from "react";
import { useState } from "react";
import { profile } from "../data/profile";
import Icon from "./Icon";
export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState("");
  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hi ${profile.nickname},\n\n${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}\nAbout: ${data.get("topic")}`;
    if (profile.email) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry: ${data.get("topic")}`)}&body=${encodeURIComponent(message)}`;
      setStatus(
        "Your email app will open with your message. Send it there to get in touch.",
      );
    } else {
      setDraft(message);
      try {
        await navigator.clipboard.writeText(message);
        setStatus("Message draft copied. Contact details will be added soon.");
      } catch {
        setStatus(
          "Your message draft is ready to copy below. Contact details will be added soon.",
        );
      }
    }
  }
  return (
    <section id="contact" className="section reveal contact-section">
      <CinematicScene>
            <div className="section-label">GOOD THINGS START WITH A CONVERSATION</div>
      <AnimatedHeading as="h2" className="section-heading">
        LET'S BUILD
        <br />
        <span className="muted-title">SOMETHING.</span>
      </AnimatedHeading>
            </CinematicScene>
      <p className="section-intro">
        A project, an opportunity, or just a hello.
        <br />
        I'd love to hear what you're thinking.
      </p>
      <form onSubmit={submit}>
        <div className="form-row">
          <label>
            Your name
            <input
              name="name"
              required
              maxLength={100}
              placeholder="How should I call you?"
              autoComplete="name"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
        </div>
        <label>
          What's on your mind?
          <select name="topic" defaultValue="Project collaboration">
            <option>Project collaboration</option>
            <option>Internship opportunity</option>
            <option>Design work</option>
            <option>Just saying hello</option>
          </select>
        </label>
        <label>
          Your message
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder="Tell me a little about your idea…"
          />
        </label>
        <button className="button primary submit-button" type="submit">
          {profile.email ? "Open email draft" : "Copy message draft"}
          <Icon name={profile.email ? "mail" : "copy"} size={18} />
        </button>
        <p className="form-hint">
          {profile.email
            ? "Opens your email app so you can review and send."
            : "Contact details coming soon. You can prepare and copy a message here."}
        </p>
        <p className="form-status" role="status">
          {status}
        </p>
        {draft && (
          <label className="draft-label">
            Your message draft
            <textarea
              readOnly
              value={draft}
              rows={6}
              onFocus={(e) => e.target.select()}
            />
          </label>
        )}
      </form>
    </section>
  );
}
