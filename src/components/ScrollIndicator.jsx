import React from "react";
const sections = [["home","Home"],["projects","Projects"],["experience","Experience"],["education","Education"],["skills","Skills"],["contact","Contact"]];
export default function ScrollIndicator({active}) {
  return <nav className="scroll-indicator" aria-label="Section progress">
    {sections.map(([id,label]) => <a key={id} href={'#'+id} aria-label={label} aria-current={active === id ? 'location' : undefined} title={label} className={active === id ? 'current' : ''}><span /></a>)}
  </nav>;
}
