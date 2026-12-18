import React from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../components/useReveal';
import ProjectCard, { projectNumber } from '../components/ProjectCard';
import DATA_MINING from '../content/generated/data-mining.json';

export default function DataMining() {
  useReveal();
  const items = [...DATA_MINING].sort((a, b) => (a.order || 0) - (b.order || 0));
  return (
    <main>
      <div className="page-header">
        <Link to="/" className="back-link r v">&larr; Back to Home</Link>
        <div className="sl r v">Latest Obsession</div>
        <h1 className="r v">Data <em>Mining.</em></h1>
        <p className="r v">Exploring data mining, anomaly prediction and datasets for African AI.</p>
      </div>

      <div className="work-section">
        {items.length === 0 ? (
          <p className="r" style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.8rem',color:'var(--ink-dim)'}}>Nothing here yet.</p>
        ) : (
          <div className="work-all-grid r">
            {items.map(p=><ProjectCard key={p.slug} p={p} number={projectNumber(p, items)} />)}
          </div>
        )}
      </div>
    </main>
  );
}