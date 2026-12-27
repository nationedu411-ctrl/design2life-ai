import React, { useState } from 'react';
import {
  WandSparkles, LayoutTemplate, Image, Shapes, Type, Layers3, FolderOpen,
  Settings, Search, Bell, Sparkles, ArrowUpRight, Plus, Coins, Menu,
  Download, Heart, Clock3, ChevronRight, X, Check, Zap, Palette, Camera
} from 'lucide-react';

const categories = [
  { name: 'Flyer & poster', icon: LayoutTemplate, detail: 'Events, promotions and announcements' },
  { name: 'Logo design', icon: Shapes, detail: 'Brand marks and identity concepts' },
  { name: 'Social media', icon: Image, detail: 'Posts, stories and campaigns' },
  { name: 'Typography', icon: Type, detail: 'Expressive text and lettering' },
  { name: 'AI photo editor', icon: Camera, detail: 'Edit, remove and transform images' },
  { name: 'Backgrounds', icon: Layers3, detail: 'Create unique visual scenes' },
];

const samples = [
  { title: 'Midnight Launch', kind: 'Product campaign', style: 'sample-one', tag: 'POPULAR' },
  { title: 'Golden Hour', kind: 'Birthday celebration', style: 'sample-two', tag: 'NEW' },
  { title: 'Studio Sessions', kind: 'Music event', style: 'sample-three', tag: 'TRENDING' },
];

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [credits, setCredits] = useState(25);
  const [notice, setNotice] = useState('');
  const [active, setActive] = useState('Home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [projects, setProjects] = useState([]);

  function generate() {
    if (!prompt.trim()) {
      setNotice('Describe your idea first, then we can shape it into a design.');
      return;
    }
    if (credits < 3) {
      setNotice('You need more credits to start a generation. Credit purchases will be added in a later release.');
      return;
    }
    setCredits(c => c - 3);
    setProjects(p => [{ title: prompt.trim().slice(0, 34), time: 'Just now' }, ...p]);
    setNotice('Prototype preview: your prompt was saved as a project. Connect an image-generation API to create the actual artwork.');
  }

  function chooseTool(name) {
    setActive(name);
    setNotice(`${name} workspace selected. This tool is part of the starter prototype; its editing engine is a next development step.`);
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><Palette size={22}/></div>
        <div><strong>Design2Life<span> AI</span></strong><small>CREATIVE STUDIO</small></div>
        <button className="close-menu" onClick={() => setMobileMenu(false)}><X size={18}/></button>
      </div>
      <button className={`nav-item ${active === 'Home' ? 'active' : ''}`} onClick={() => setActive('Home')}><Layers3 size={18}/> Home</button>
      <p className="nav-label">CREATE</p>
      {categories.map(({name, icon: Icon}) => <button className={`nav-item ${active === name ? 'active' : ''}`} key={name} onClick={() => chooseTool(name)}><Icon size={18}/>{name}</button>)}
      <p className="nav-label">YOUR WORKSPACE</p>
      <button className="nav-item" onClick={() => setNotice('Your saved projects will appear here.')}><FolderOpen size={18}/> My projects</button>
      <button className="nav-item" onClick={() => setNotice('Template browsing will be added in the next release.')}><LayoutTemplate size={18}/> Templates</button>
      <div className="sidebar-bottom">
        <div className="credit-card">
          <div className="credit-top"><span><Coins size={15}/> AI credits</span><strong>{credits}</strong></div>
          <div className="credit-track"><i style={{width: `${credits / 50 * 100}%`}}/></div>
          <small>Prototype balance · generation costs 3 credits</small>
          <button onClick={() => setNotice('Credit packs and secure payments will be connected in a later release.')}>Get more credits <ArrowUpRight size={14}/></button>
        </div>
        <button className="nav-item" onClick={() => setNotice('Settings will be available when accounts are connected.')}><Settings size={18}/> Settings</button>
        <div className="profile"><div className="avatar">D</div><div><strong>Designer account</strong><small>Free creator plan</small></div><span className="online-dot"/></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setMobileMenu(true)}><Menu/></button>
        <div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>{active}</strong></div>
        <div className="top-actions"><button className="icon-btn" aria-label="Search" onClick={() => setNotice('Search across projects and templates will be added soon.')}><Search size={18}/></button><button className="icon-btn" aria-label="Notifications" onClick={() => setNotice('You are all caught up.')}><Bell size={18}/></button><div className="top-credit"><Coins size={15}/>{credits} credits</div></div>
      </header>

      <div className="content">
        <section className="welcome-row">
          <div><div className="eyebrow"><span className="pulse"/> YOUR CREATIVE WORLD STARTS HERE</div><h1>Make something<br/><em>extraordinary.</em></h1><p>Big ideas deserve beautiful designs. Tell us what you're imagining.</p></div>
          <div className="welcome-orb"><div className="orb-inner"><WandSparkles size={42}/><span>CREATE<br/>WITHOUT LIMITS</span></div></div>
        </section>

        <section className="prompt-panel">
          <div className="prompt-heading"><div><Sparkles size={17}/><strong>Bring your imagination to life</strong></div><span>AI DESIGN STUDIO</span></div>
          <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Describe the design in your mind...&#10;Example: A premium black and gold flyer for a luxury fashion launch, elegant typography, dramatic lighting."/>
          <div className="prompt-footer"><span><WandSparkles size={14}/> Be descriptive. The more detail, the better.</span><button className="generate-btn" onClick={generate}><Sparkles size={16}/> Generate design <span>3 credits</span></button></div>
        </section>

        {notice && <div className="notice"><span>{notice}</span><button onClick={() => setNotice('')}><X size={16}/></button></div>}

        <section className="section-block">
          <div className="section-heading"><div><span className="eyebrow">START CREATING</span><h2>What are we making today?</h2></div><button className="text-link" onClick={() => setNotice('All creative tools are shown here in the prototype.')}>Explore tools <ArrowUpRight size={15}/></button></div>
          <div className="tool-grid">{categories.map(({name, icon: Icon, detail}) => <button className="tool-card" key={name} onClick={() => chooseTool(name)}><div className="tool-icon"><Icon size={20}/></div><div><strong>{name}</strong><small>{detail}</small></div><ArrowUpRight className="tool-arrow" size={16}/></button>)}</div>
        </section>

        <section className="section-block inspiration">
          <div className="section-heading"><div><span className="eyebrow">A LITTLE INSPIRATION</span><h2>Made to spark ideas</h2></div><button className="text-link" onClick={() => setNotice('More inspiration collections are coming soon.')}>View gallery <ArrowUpRight size={15}/></button></div>
          <div className="sample-grid">{samples.map((s, i) => <button className="sample-card" key={s.title} onClick={() => {setPrompt(`Create a ${s.kind.toLowerCase()} design inspired by ${s.title}.`); setNotice('Inspiration added to your prompt.');}}><div className={`sample-art ${s.style}`}><span className="sample-tag">{s.tag}</span><div className="sample-art-copy">{i===0 ? <><small>THE NEXT CHAPTER</small><b>MAKE<br/>WAVES.</b><i>NEW SEASON / 2026</i></> : i===1 ? <><small>A DAY TO REMEMBER</small><b>GOLDEN<br/>HOUR</b><i>CELEBRATE IN STYLE</i></> : <><small>LIVE • LOUD • LOCAL</small><b>STUDIO<br/>SESSIONS</b><i>THE SOUND OF NOW</i></>}</div></div><div className="sample-info"><div><strong>{s.title}</strong><small>{s.kind}</small></div><Heart size={17}/></div></button>)}</div>
        </section>

        <section className="section-block projects-section">
          <div className="section-heading"><div><span className="eyebrow">YOUR CANVAS</span><h2>Recent projects</h2></div><button className="text-link" onClick={() => setNotice('Your full project library will be available with account storage.')}>See all <ArrowUpRight size={15}/></button></div>
          {projects.length ? <div className="project-list">{projects.map((p,i)=><div className="project-row" key={i}><div className="project-thumb"><Image size={20}/></div><div><strong>{p.title}</strong><small>{p.time} · Draft prompt</small></div><span className="draft-pill">DRAFT</span></div>)}</div> : <div className="empty-state"><div className="empty-icon"><FolderOpen size={24}/></div><strong>Your next great idea belongs here.</strong><span>Start with a prompt above. Your projects will show up here.</span><button onClick={() => document.querySelector('textarea')?.focus()}><Plus size={15}/> Start a project</button></div>}
        </section>
        <footer><span>© 2026 Design2Life AI</span><span>YOUR IMAGINATION. OUR INNOVATION.</span><span>Prototype v0.1</span></footer>
      </div>
    </main>
  </div>;
}
