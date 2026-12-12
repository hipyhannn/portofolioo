interface ToolSpec {
  match: RegExp;
  label: string;
  color: string;
  svg: React.ReactNode;
}

const TOOL_SPECS: ToolSpec[] = [
  {
    match: /autocad/i,
    label: 'AutoCAD',
    color: '#E51937',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 4.2 20h3.3l1.6-3.7h5.8L16.5 20h3.3L12 3Zm-1.7 10.6L12 9.4l1.7 4.2h-3.4Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    match: /fusion\s*360/i,
    label: 'Fusion 360',
    color: '#F26522',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 4h12v3.6H9.8v3.2h6.8v3.5H9.8V20H6V4Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    match: /solidworks/i,
    label: 'SolidWorks',
    color: '#DA291C',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15.8 7.5c-1.1-.8-2.4-1.2-3.9-1.2-2.6 0-4.4 1.3-4.4 3.3 0 2 1.6 2.8 4 3.3 1.7.4 2.4.8 2.4 1.6 0 .9-.9 1.5-2.3 1.5-1.4 0-2.5-.5-3.5-1.3l-1.8 2.2c1.2 1.1 3 1.8 5.2 1.8 3.2 0 5.3-1.6 5.3-3.9 0-2.1-1.6-3.1-4.2-3.7-1.6-.4-2.2-.7-2.2-1.4 0-.7.7-1.2 1.9-1.2 1.1 0 2 .3 2.9.9l.6-2.9Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    match: /ansys/i,
    label: 'ANSYS FEA',
    color: '#D99B00',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.1 3.5 4.2 20h3.7l4.1-9.1L16.3 20H20l-7.9-16.5Z" fill="currentColor" />
        <path d="M14.3 14.2 17 20h2.8l-4-8.2-1.5 2.4Z" fill="#14171A" fillOpacity="0.35" />
      </svg>
    ),
  },
  {
    match: /rhino/i,
    label: 'Rhinoceros',
    color: '#1F2937',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.5 15.5 7 9.5l5.5-2 3.5 2.2 3.5-3.7-.7 5.2L17 15.5l-2.5 2h-10Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <circle cx="14.2" cy="11.2" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    match: /maxsurf/i,
    label: 'Maxsurf',
    color: '#0B6AA2',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 13.5c3.5-4 8-5.5 18-3.5-3.5 4.2-8.5 5.8-18 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M3.5 17.5c3-1.4 5.5-1.4 8.5 0s5.5 1.4 8.5 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    match: /arduino/i,
    label: 'Arduino',
    color: '#00979D',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 15.5a3.5 3.5 0 1 1 0-7c2 0 3.2 1.8 4.5 3.5 1.3 1.7 2.5 3.5 4.5 3.5a3.5 3.5 0 1 0 0-7c-2 0-3.2 1.8-4.5 3.5-1.3 1.7-2.5 3.5-4.5 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.9" />
      </svg>
    ),
  },
  {
    match: /dht11|sensor/i,
    label: 'DHT11',
    color: '#1E88E5',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4v9.2a3.5 3.5 0 1 0 0 6.8 3.5 3.5 0 0 0 0-6.8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="12" cy="16.6" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    match: /lcd/i,
    label: 'LCD',
    color: '#2E7D32',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="6.5" width="17" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
        <path d="M7 10.5h6M7 13.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    match: /panel surya|solar/i,
    label: 'Solar',
    color: '#E65100',
    svg: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 17 8 7h8l3 10H5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 7v10M6.8 12h10.4" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
];

interface ToolBadgesProps {
  toolsText: string;
}

export function ToolBadges({ toolsText }: ToolBadgesProps) {
  const parts = toolsText
    .split(/,|\bdan\b|\band\b/i)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="tool-badge-list">
      {parts.map((raw) => {
        const spec = TOOL_SPECS.find((item) => item.match.test(raw));
        if (!spec) {
          return (
            <span key={raw} className="tool-badge">
              <span>{raw}</span>
            </span>
          );
        }
        return (
          <span
            key={raw}
            className="tool-badge"
            title={raw}
            style={{ ['--tool-color' as string]: spec.color }}
          >
            <span className="tool-badge-icon">{spec.svg}</span>
            <span className="tool-badge-label">{raw}</span>
          </span>
        );
      })}
    </div>
  );
}
