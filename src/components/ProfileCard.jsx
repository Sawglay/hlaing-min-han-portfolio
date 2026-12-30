import React from "react";
import { profile } from "../data/profile";
import Icon from "./Icon";
import HoldDownload from "./HoldDownload";
import CodeEditor from "./CodeEditor";
export default function ProfileCard({ animate }) {
  return (
    <aside className="intro-panel" aria-label="Personal introduction">
      <h2 className="intro-name">{profile.name}</h2>
      <p className="intro-bio">{profile.description}</p>
      <div className="intro-actions">
        <a href="#projects">View Projects</a>
        <HoldDownload url={profile.cv} />
      </div>
      <div className="intro-socials">
        <a href={profile.email ? 'mailto:' + profile.email : '#contact'} aria-label="Email or contact"><Icon name="mail" /></a>
        {['github','linkedin'].map(name => profile[name] ?
          <a key={name} href={profile[name]} target="_blank" rel="noreferrer" aria-label={name}><Icon name={name}/></a> :
          <button key={name} disabled aria-label={name + " link not configured"} title={name + " link not configured"}><Icon name={name}/></button>)}
      </div>
      <CodeEditor animate={animate} />
    </aside>
  );
}
