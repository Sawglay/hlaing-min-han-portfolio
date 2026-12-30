import CinematicScene from "./CinematicScene";
import FractalGlass from "./FractalGlass";
import watchScrollScene from "./watchScrollScene";
import React, { useEffect, useRef, useState } from "react";
import { Figma, Palette, Github, BarChart3, X, ChevronLeft, ChevronRight } from "lucide-react";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { figmaWork, repositoryWork, analyticsWork } from "../data/work";

const files = import.meta.glob("../assets/visual-design/**/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP,AVIF,GIF,SVG}", { eager: true, query: "?url", import: "default" });
const artwork = Object.entries(files).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([path, url]) => ({
  url, title: path.split("/").pop().replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
}));

const sections = [
  { id: "figma", title: "Figma", detail: "Interfaces, wireframes and product concepts built around how people use software.", icon: Figma, tone: "violet" },
  { id: "visual-design", title: "Visual Design", detail: "A place for my graphic design, visual content and creative experiments.", icon: Palette, tone: "red" },
  { id: "github", title: "GitHub Repositories", detail: "The code behind my projects, from full-stack applications to backend services.", icon: Github, tone: "green" },
  { id: "data", title: "Data Analytics & Visualization", detail: "Turning raw information into dashboards, clear visuals and useful business insights.", icon: BarChart3, tone: "blue" },
];

function WorkArtwork({ type, icon: Icon }) {
  return <div className={`work-art work-art-${type}`} aria-hidden="true">
    <div className="work-art-orbit" />
    {type === "figma" && <div className="work-figma-frames"><i/><i/><i/></div>}
    {type === "visual-design" && <div className="work-design-sheets"><i/><i/><i/></div>}
    {type === "github" && <div className="work-code-lines">{[.65,.42,.8,.5,.35,.71].map((w,i)=><i key={i} style={{width:`${w*100}%`}}/>)}</div>}
    {type === "data" && <div className="work-data-bars">{[.32,.57,.43,.79,.63,.91].map((h,i)=><i key={i} style={{height:`${h*100}%`}}/>)}</div>}
    <div className="work-art-icon"><Icon size={42} strokeWidth={1.5}/></div>
  </div>;
}

function WorkEntries({ items, action }) {
  return <div className="work-entries">
    {items.map(({title, description, tools, url}) => <article className="work-entry" key={title}>
      <div><h3>{title}</h3><p>{description}</p>{tools && <small>{tools}</small>}</div>
      {url && <a className="work-link" href={url} target="_blank" rel="noreferrer">{action}</a>}
    </article>)}
  </div>;
}

const previewFiles = import.meta.glob("../assets/work-previews/*.{jpg,jpeg,png,webp,avif}", { eager:true, query:"?url", import:"default" });
const previewFor = (key) => Object.entries(previewFiles).find(([path])=>path.split("/").pop().replace(/\.[^.]+$/, "")===key)?.[1];

function ProjectPreview({ item, type }) {
  const image = previewFor(item.preview);
  const data = type === "data";
  return <div className={`showcase-visual showcase-${item.preview}`}>
    {image ? <img className="showcase-image" src={image} alt={`${item.title} project preview`} loading="lazy" decoding="async"/> :
      <div className="showcase-concept">
        <span className="showcase-preview-label">Illustrative preview</span>
        <div className={`showcase-window ${data?"showcase-dashboard":"showcase-interface"}`} aria-hidden="true">
          <div className="showcase-window-bar"><i/><i/><i/><span>{item.title}</span></div>
          {data ? <div className="showcase-dashboard-content">
            <div className="showcase-metric-row"><i/><i/><i/></div>
            <div className="showcase-chart-layout"><div className="showcase-bar-chart">{[42,72,55,87,65,92,76].map((h,i)=><i key={i} style={{height:h+"%"}}/>)}</div><div className="showcase-chart-side"><div className="showcase-donut"/><div className="showcase-lines"><i/><i/><i/></div></div></div>
            <div className="showcase-table"><i/><i/><i/></div>
          </div> : <div className="showcase-interface-body">
            <div className="showcase-rail"><b/><i/><i/><i/><i/></div>
            <div className="showcase-interface-main"><div className="showcase-interface-title"><i/><i/></div><div className="showcase-feature"><div className="showcase-shape"/><div className="showcase-lines"><i/><i/><i/></div></div><div className="showcase-ui-cards"><i/><i/><i/></div></div>
          </div>}
        </div>
      </div>}
  </div>;
}

function ProjectShowcase({ section, items, action }) {
  const {id,title,detail} = section;
  return <section id={`work/${id}`} className="work-showcase" aria-labelledby={`work-heading-${id}`}>
    <CinematicScene variant="work"><header className="showcase-section-heading">
      <h2 id={`work-heading-${id}`}>{title}<span>.</span></h2>
      <p>{detail}</p>
    </header></CinematicScene>
    {items.map(item=><article className="showcase-project" key={item.title}>
      <div className="showcase-project-copy">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.tools && <small>{item.tools}</small>}
        {item.url ? <a className="showcase-cta" href={item.url} target="_blank" rel="noreferrer">{action}</a> : <button className="showcase-cta" disabled title="Add the project share URL in src/data/work.js">Link not added</button>}
      </div>
      <ProjectPreview item={item} type={id}/>
    </article>)}
  </section>;
}

const clamp = n => Math.min(1,Math.max(0,n));
const smooth = n => {const t=clamp(n); return t*t*(3-2*t);};
function RepositoryScene() {
  const track = useRef(null);
  const stage = useRef(null);
  useEffect(()=>{
    const el=track.current, panel=stage.current;
    let last="";
    return watchScrollScene(el, panel, ({rect, pin, travel}) => {
      const p=clamp((pin-rect.top)/travel);
      const key=p.toFixed(3)+"/"+rect.top.toFixed(1);
      if(key===last)return;
      last=key;
      // Sequential, non-overlapping titles. No clipped glyphs or competing
      // scramble effect during the scroll-driven camera move.
      const approach=smooth((window.innerHeight-rect.top)/Math.max(1,window.innerHeight-pin));
      const fade=smooth((p-.34)/.19);
      const repo=smooth((p-.53)/.25);
      panel.style.setProperty("--signature-reveal", "0%");
      panel.style.setProperty("--signature-opacity",1-fade);
      panel.style.setProperty("--signature-scale",1);
      panel.style.setProperty("--signature-depth",(-155*(1-approach)+80*fade)+"px");
      panel.style.setProperty("--repo-opacity",repo);
      panel.style.setProperty("--repo-offset","0px");
      panel.style.setProperty("--repo-depth",(-190*(1-repo))+"px");
      panel.style.setProperty("--repo-tilt","0deg");
      panel.style.setProperty("--repo-clip","0%");
    });
  },[]);
  return <div ref={track} className="repo-scroll-track">
    <div ref={stage} className="repo-scroll-stage">
      <FractalGlass variant="repo" />
      <div className="repo-signature" aria-hidden="true"><Github size={48} strokeWidth={1.5}/><span>GITHUB<span className="repo-intro-dot">.</span></span></div>
      <div className="repo-scene-copy">
        <Github size={34} strokeWidth={1.5}/>
        <h2 id="work-heading-github">FROM CODE<br/>TO <em>CREATION.</em></h2>
        <p>GitHub Repositories</p>
      </div>
    </div>
  </div>;
}

function RepositorySection() {
  return <section id="work/github" className="work-section work-repo" aria-labelledby="work-heading-github">
    <RepositoryScene/>
    <div className="repo-list-intro">
      <div><h3>Explore the source code.</h3><p>The code behind my projects, from full-stack applications to backend services.</p></div>
      <a className="work-link work-github-link" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer"><Github size={17}/> View my repositories</a>
    </div>
    <WorkEntries items={[...repositoryWork,...projects.filter(p=>p.sourceUrl).map(p=>({title:p.name,description:p.description,url:p.sourceUrl}))]} action="View repository"/>
  </section>;
}

function Gallery() {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    if (index !== null && el && !el.open) el.showModal();
  }, [index]);
  function close() {
    setIndex(null);
    dialog.current?.close();
    trigger.current?.focus();
  }
  function step(delta) { setIndex(i => (i + delta + artwork.length) % artwork.length); }
  return <>
    <div className="work-gallery" aria-label="Visual design gallery">
      <div className="work-gallery-heading">
        <h3>Design gallery</h3>
        <p>{artwork.length ? "Scroll to explore · Select an artwork to enlarge" : "Animation preview · Sample cards will be replaced by your artwork"}</p>
      </div>
      {artwork.length ? artwork.map((item,i) => <button key={item.url} className="work-gallery-item" style={{"--card-order":i+1,"--card-tilt":`${[-2,1.5,-1.5,2][i%4]}deg`}} onClick={e=>{trigger.current=e.currentTarget;setIndex(i);}} aria-label={`View ${item.title}`}>
        <img src={item.url} alt={item.title} loading={i<2?"eager":"lazy"} decoding="async"/>
        <span>{item.title}</span>
      </button>) : ["composition","type","colour","form"].map((kind,i)=><div key={kind} className={`work-gallery-item work-gallery-sample work-gallery-sample-${kind}`} style={{"--card-order":i+1,"--card-tilt":`${[-2,1.5,-1.5,2][i]}deg`}} aria-hidden="true">
        <div className="sample-art"><i/><i/><i/><strong>{["01","Aa","03","04"][i]}</strong></div>
        <span>Sample artwork · {kind}</span>
      </div>)}
    </div>
    <dialog ref={dialog} className="work-lightbox" onCancel={e=>{e.preventDefault();close();}} onClose={()=>{setIndex(null);trigger.current?.focus();}} onClick={e=>{if(e.target===dialog.current)close();}} onKeyDown={e=>{if(index===null)return;if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1);}}>
      {index !== null && <div className="work-lightbox-content">
        <button className="work-lightbox-close" aria-label="Close artwork" onClick={close}><X size={23}/></button>
        <img src={artwork[index].url} alt={artwork[index].title}/>
        <div className="work-lightbox-controls">
          <button onClick={()=>step(-1)} disabled={artwork.length<2} aria-label="Previous artwork"><ChevronLeft/></button>
          <span>{artwork[index].title} · {index+1}/{artwork.length}</span>
          <button onClick={()=>step(1)} disabled={artwork.length<2} aria-label="Next artwork"><ChevronRight/></button>
        </div>
      </div>}
    </dialog>
  </>;
}

export default function WorkPage() {
  return <>
    <main id="work-main" className="work-page">
    <header className="work-header">
      <FractalGlass variant="intro" />
      <span className="work-header-orb" aria-hidden="true">
        <span className="work-orbit work-orbit--primary"><i className="work-orbit-satellite" /></span>
        <span className="work-orbit work-orbit--secondary"><i className="work-orbit-satellite" /></span>
      </span>
      <a href="#home" className="work-back">Back to homepage</a>
      <h1 tabIndex={-1} id="work-title">EXPLORE <span>MY WORK<span className="accent-dot">.</span></span></h1>
      <p>Design, development and data — all in one place.</p>
      <nav className="work-category-nav" aria-label="Work categories">
        {sections.map(({id,title,icon:Icon})=><a href={`#work/${id}`} key={id}><Icon size={17}/>{title}</a>)}
      </nav>
    </header>
    <div className="work-sections">
      <ProjectShowcase section={sections[0]} items={figmaWork} action="Open in Figma"/>
      <section id="work/visual-design" className="work-section work-tone-red" aria-labelledby="work-heading-visual-design">
        <CinematicScene variant="visual"><div className="work-section-hero">
          <div className="work-section-copy">
            <h2 id="work-heading-visual-design">Visual Design<span>.</span></h2>
            <p>{sections[1].detail}</p>
          </div>
          <WorkArtwork type="visual-design" icon={Palette}/>
        </div></CinematicScene>
        <Gallery/>
      </section>
      <RepositorySection/>
      <ProjectShowcase section={sections[3]} items={analyticsWork} action="View dashboard"/>
    </div>
    <footer className="work-footer"><span>© {new Date().getFullYear()} Hlaing Min Han</span><a href="#work" onClick={e=>{if(window.location.hash==="#work"){e.preventDefault();window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});}}}>Back to top</a><a href="#home">Homepage</a></footer>
  </main></>;
}
