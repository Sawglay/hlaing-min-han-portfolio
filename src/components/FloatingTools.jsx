import React, { useState, useRef, useEffect } from "react";
import { Terminal, MessageCircle, X, Pause, Play } from "lucide-react";
import { profile } from "../data/profile";

const commands = {
  help: "Commands: help, about, projects, skills, contact, clear",
  about: profile.description,
  projects: "Medora · SupplyConnect · Exhibition Planner · Department Insights",
  skills: "React · JavaScript · Python · Java · FastAPI · SQL",
  contact: "Use the contact button to get in touch.",
};

export default function FloatingTools({ motionPaused, setMotionPaused }) {
  const [panel, setPanel] = useState(null);
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([]);
  const trigger = useRef(null);
  const closeRef = useRef(null);
  const open = (name, event) => {
    if (panel === name) { setPanel(null); return; }
    trigger.current = event.currentTarget;
    setPanel(name);
  };
  const close = () => { setPanel(null); trigger.current?.focus(); };
  useEffect(() => { if (panel) closeRef.current?.focus(); }, [panel]);
  const submit = (event) => {
    event.preventDefault();
    const input = command.trim().toLowerCase();
    if (!input) return;
    setCommand("");
    if (input === "clear") { setHistory([]); return; }
    setHistory(items => [...items, { input, output: Object.hasOwn(commands, input) ? commands[input] : "Unknown command. Type help." }].slice(-12));
  };
  return (
    <div className="floating-tools" onKeyDown={e => { if (e.key === "Escape" && panel) close(); }}>
      {panel && <section className="floating-panel" aria-label={panel === "terminal" ? "Portfolio terminal" : "Contact shortcuts"}>
        <header><strong>{panel === "terminal" ? "Portfolio terminal" : "Let's connect"}</strong><button ref={closeRef} onClick={close} aria-label="Close panel"><X size={19} /></button></header>
        {panel === "terminal" ? <>
          <div className="terminal-log" aria-live="polite"><p>Welcome. Type <b>help</b> to explore.</p>{history.map((item, i) => <div key={i}><p className="terminal-command">&gt; {item.input}</p><p>{item.output}</p></div>)}</div>
          <form onSubmit={submit} className="terminal-input"><label htmlFor="portfolio-command">&gt;</label><input id="portfolio-command" aria-label="Terminal command" value={command} onChange={e => setCommand(e.target.value)} autoComplete="off" placeholder="help" /><button type="submit">Run</button></form>
          <button className="motion-toggle" onClick={() => setMotionPaused(v => !v)} aria-pressed={motionPaused}>{motionPaused ? <Play size={15} /> : <Pause size={15} />}{motionPaused ? "Resume stars" : "Pause stars"}</button>
        </> : <div className="contact-shortcuts"><p>Have a question or project idea? I'd love to hear from you.</p><a href="#contact" onClick={close}>Open contact form</a></div>}
      </section>}
      <button className="floating-icon" aria-label="Open portfolio terminal" aria-expanded={panel === "terminal"} onClick={e => open("terminal", e)} title="Terminal / motion settings"><Terminal size={23} strokeWidth={1.8} /></button>
      <button className="floating-icon chat-icon" aria-label="Open contact shortcuts" aria-expanded={panel === "contact"} onClick={e => open("contact", e)} title="Contact"><MessageCircle size={23} strokeWidth={1.8} /></button>
    </div>
  );
}
