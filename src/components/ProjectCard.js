import React from 'react';

const SC = {
  Live:{ bg:'rgba(100,200,100,0.1)',color:'#6dc86d',border:'rgba(100,200,100,0.2)' },
  Building:{ bg:'rgba(212,175,114,0.1)',color:'var(--gold)',border:'rgba(212,175,114,0.2)' },
  'In Review':{ bg:'rgba(212,175,114,0.1)',color:'var(--gold)',border:'rgba(212,175,114,0.2)' },
  'Coming Soon':{ bg:'rgba(212,175,114,0.1)',color:'var(--gold)',border:'rgba(212,175,114,0.2)' },
};

export function statusLabel(p) {
  return p.detail ? p.status + ' · ' + p.detail : p.status;
}

export default function ProjectCard({ p }) {
  const s = SC[p.status] || SC.Building;
  const n = String(p.order).padStart(2, '0');
  return (
    <div className="work-card r"
      onMouseEnter={e=>e.currentTarget.style.background='var(--surface2)'}
      onMouseLeave={e=>e.currentTarget.style.background='var(--surface)'}
    >
      <div className="work-card-num">{n}</div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:'1rem',marginBottom:'.5rem'}}>
        <h3>{p.title}</h3>
        <span className="work-status" style={{background:s.bg,color:s.color,border:`1px solid ${s.border}`,flexShrink:0}}>{p.status}</span>
      </div>
      <div style={{display:'flex',flexWrap:'wrap',gap:'.3rem',marginBottom:'.8rem'}}>
        {(p.tags || []).map(t=><span key={t} className="work-tag">{t}</span>)}
      </div>
      <p>{p.description}</p>
      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.52rem',color:'var(--ink-dim)',opacity:.5,marginBottom:'.8rem'}}>{statusLabel(p)}</div>
      {p.url&&<a href={p.url} target="_blank" rel="noreferrer" className="btn-s" style={{fontSize:'.6rem',padding:'.55rem 1rem',alignSelf:'flex-start'}}>Visit →</a>}
    </div>
  );
}
