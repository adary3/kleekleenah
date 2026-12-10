import React from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../components/useReveal';
import ProjectCard, { projectNumber } from '../components/ProjectCard';
import PROJECTS from '../content/generated/projects.json';

export default function Work() {
  useReveal();
  const sorted = [...PROJECTS].sort((a, b) => (a.order || 0) - (b.order || 0));
  const num = p => projectNumber(p, PROJECTS);
  const featured = sorted.filter(p=>p.featured);
  const rest = sorted.filter(p=>!p.featured);
  return (
    <main>
      <div className="page-header">
        <Link to="/" className="back-link r v">← Back to Home</Link>
        <div className="sl r v">Built From Obsession</div>
        <h1 className="r v">All the <em>Work.</em></h1>
        <p className="r v">Every tool, site and app — built because something pulled me in. Not because there was a plan.</p>
      </div>

      <div className="work-section">
        <div className="sl r" style={{marginBottom:'1.5rem'}}>Featured</div>
        <div className="work-featured-grid r">
          {featured.map(p=><ProjectCard key={p.slug} p={p} number={num(p)} />)}
        </div>

        <div className="sl r" style={{marginBottom:'1.5rem',marginTop:'3rem'}}>All Projects</div>
        <div className="work-all-grid r">
          {rest.map(p=><ProjectCard key={p.slug} p={p} number={num(p)} />)}
        </div>
      </div>

      <footer style={{background:'var(--surface)',borderTop:'1px solid var(--border-dim)',padding:'2.5rem 3rem'}}>
        <div style={{maxWidth:'1100px',margin:'0 auto',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'1.5rem'}}>
          <div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:'1.2rem',fontWeight:900,color:'var(--ink)'}}>Klee<span style={{color:'var(--gold)'}}>OnAI</span></div>
            <div style={{fontFamily:"'Playfair Display',serif",fontStyle:'italic',fontSize:'.85rem',color:'var(--ink-dim)',marginTop:'.5rem',maxWidth:'380px',lineHeight:1.6}}>"Gentlemen by day. Philosopher by night. Contrarian by necessity. Rebel by fate &amp; anarchist by choice."</div>
          </div>
          <div style={{display:'flex',gap:'1.8rem',flexWrap:'wrap'}}>
            <a href="https://x.com/kleeonai" target="_blank" rel="noreferrer" style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.58rem',letterSpacing:'.15em',textTransform:'uppercase',color:'var(--ink-dim)',textDecoration:'none'}}>X</a>
            <a href="https://www.linkedin.com/in/abakar-ahmat-oumar-122b2a288/" target="_blank" rel="noreferrer" style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.58rem',letterSpacing:'.15em',textTransform:'uppercase',color:'var(--ink-dim)',textDecoration:'none'}}>LinkedIn</a>
            <a href="https://selar.com/m/abakar-ahmat-oumar1" target="_blank" rel="noreferrer" style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.58rem',letterSpacing:'.15em',textTransform:'uppercase',color:'var(--ink-dim)',textDecoration:'none'}}>Selar</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
