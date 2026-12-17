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

        <div className="sl r" style={{marginBottom:'1.5rem',marginTop:'3rem'}}>More Projects</div>
        <div className="work-all-grid r">
          {rest.map(p=><ProjectCard key={p.slug} p={p} number={num(p)} />)}
        </div>
      </div>

    </main>
  );
}
