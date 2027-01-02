import type { CSSProperties } from 'react';
import type { Project } from '../data/portfolio';

export default function ArchitectureDiagram({ project }: { project: Project }) {
  const count = project.caseStudy.architecture.length;
  const left = 42;
  const boxWidth = 164;
  const gap = count > 1 ? (916 - boxWidth) / (count - 1) : 0;

  return (
    <div className="architecture-card rounded-2xl border border-white/10 bg-[#0b0d13] p-3 sm:p-5" style={{ '--flow-accent': project.palette.accent } as CSSProperties}>
      <svg
        viewBox="0 0 1000 260"
        role="img"
        aria-labelledby={`architecture-title-${project.id} architecture-desc-${project.id}`}
        className="architecture-desktop h-auto w-full"
      >
        <title id={`architecture-title-${project.id}`}>{project.title} architecture</title>
        <desc id={`architecture-desc-${project.id}`}>{project.caseStudy.architecture.join(' flows to ')}</desc>
        <defs>
          <linearGradient id={`architecture-line-${project.id}`} x1="0" x2="1">
            <stop offset="0%" stopColor="#e5132b" stopOpacity=".45" />
            <stop offset="100%" stopColor={project.palette.accent} stopOpacity=".95" />
          </linearGradient>
        </defs>
        {project.caseStudy.architecture.slice(0, -1).map((_, i) => {
          const x = left + i * gap;
          return <path key={`line-${i}`} d={`M ${x + boxWidth} 130 H ${left + (i + 1) * gap - 14}`} fill="none" stroke={`url(#architecture-line-${project.id})`} strokeWidth="3" markerEnd={`url(#architecture-arrow-${project.id})`} />;
        })}
        <defs>
          <marker id={`architecture-arrow-${project.id}`} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
            <path d="M0 0 L9 4.5 L0 9 Z" fill={project.palette.accent} />
          </marker>
        </defs>
        {project.caseStudy.architecture.map((label, i) => {
          const x = left + i * gap;
          return (
            <g key={label}>
              <rect x={x} y="75" width={boxWidth} height="110" rx="16" fill="#141722" stroke={project.palette.accent} strokeOpacity=".55" />
              <circle cx={x + 22} cy="98" r="5" fill={project.palette.accent} />
              <text x={x + 18} y="128" fill="#f4f1ec" fontFamily="Inter, Arial, sans-serif" fontSize="16" fontWeight="600">
                {label.split(' ').reduce<string[]>((lines, word) => {
                  const last = lines.length - 1;
                  if (last < 0 || `${lines[last]} ${word}`.length > 16) lines.push(word);
                  else lines[last] += ` ${word}`;
                  return lines;
                }, []).slice(0, 3).map((line, lineIndex) => (
                  <tspan key={lineIndex} x={x + 18} dy={lineIndex === 0 ? 0 : 21}>{line}</tspan>
                ))}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="architecture-mobile" aria-label="Architecture flow">
        {project.caseStudy.architecture.map((label, index) => (
          <li key={label}>
            <span className="architecture-step">{String(index + 1).padStart(2, '0')}</span>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
