import React from 'react';

interface ArchivalPosterProps {
  id: string;
  title: string;
  subtitle?: string;
  year?: number | string;
  region?: string;
  badge?: string;
  variant?: 'film' | 'tv' | 'director' | 'chapter';
  aspect?: 'portrait' | 'wide';
}

function hashCode(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const PALETTES = [
  { bg: '#0B1325', accent: '#D4AF5F', secondary: '#1C2E4A', ink: '#F3F6FB' },
  { bg: '#131624', accent: '#C89B54', secondary: '#262C42', ink: '#EFF2F7' },
  { bg: '#0D1924', accent: '#79A8CE', secondary: '#172E42', ink: '#EEF4FA' },
  { bg: '#16111B', accent: '#CE7D6A', secondary: '#2A1E33', ink: '#F5F0F4' },
  { bg: '#0B181A', accent: '#7AB9A5', secondary: '#163034', ink: '#EEF6F5' },
  { bg: '#141311', accent: '#D8B467', secondary: '#29261F', ink: '#F5F2EA' },
];

export const ArchivalPoster: React.FC<ArchivalPosterProps> = ({
  id,
  title,
  subtitle,
  year,
  region,
  badge,
  variant = 'film',
  aspect = 'portrait',
}) => {
  const h = hashCode(id + title);
  const pal = PALETTES[h % PALETTES.length];
  const motif = h % 4;
  const w = aspect === 'wide' ? 420 : 260;
  const height = aspect === 'wide' ? 210 : 360;
  const shortTitle = title.length > 14 ? `${title.slice(0, 14)}…` : title;
  const shortSub = subtitle && subtitle.length > 26 ? `${subtitle.slice(0, 26)}…` : subtitle;

  return (
    <svg
      viewBox={`0 0 ${w} ${height}`}
      role="img"
      aria-label={`${title} 原创档案排版封面`}
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        background: pal.bg,
      }}
    >
      <rect width={w} height={height} fill={pal.bg} />

      {/* Subtle archival film sprocket edge */}
      <g fill={pal.accent} fillOpacity="0.18">
        {Array.from({ length: aspect === 'wide' ? 6 : 11 }).map((_, idx) => (
          <React.Fragment key={idx}>
            <rect x={8} y={14 + idx * 31} width={6} height={14} rx={1.5} />
            <rect x={w - 14} y={14 + idx * 31} width={6} height={14} rx={1.5} />
          </React.Fragment>
        ))}
      </g>

      {/* Inner Editorial Frame */}
      <rect
        x={22}
        y={14}
        width={w - 44}
        height={height - 28}
        fill="none"
        stroke={pal.accent}
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {/* Abstract Cinema Motif */}
      {motif === 0 && (
        <g opacity="0.55">
          <circle cx={w * 0.52} cy={height * 0.42} r={aspect === 'wide' ? 56 : 64} fill={pal.secondary} />
          <circle
            cx={w * 0.52}
            cy={height * 0.42}
            r={aspect === 'wide' ? 42 : 48}
            fill="none"
            stroke={pal.accent}
            strokeWidth="1.4"
            strokeDasharray="6 5"
          />
          <circle cx={w * 0.52} cy={height * 0.42} r={10} fill={pal.accent} />
        </g>
      )}
      {motif === 1 && (
        <g opacity="0.55">
          <polygon
            points={`${w * 0.2},${height * 0.2} ${w * 0.82},${height * 0.48} ${w * 0.2},${height * 0.62}`}
            fill={pal.secondary}
          />
          <line x1={24} y1={height * 0.42} x2={w - 24} y2={height * 0.42} stroke={pal.accent} strokeWidth="1" strokeOpacity="0.5" />
          <circle cx={w * 0.68} cy={height * 0.34} r={22} fill="none" stroke={pal.accent} strokeWidth="1.5" />
        </g>
      )}
      {motif === 2 && (
        <g opacity="0.55">
          <rect x={w * 0.24} y={height * 0.22} width={w * 0.52} height={height * 0.34} fill={pal.secondary} />
          <rect
            x={w * 0.3}
            y={height * 0.27}
            width={w * 0.4}
            height={height * 0.24}
            fill="none"
            stroke={pal.accent}
            strokeWidth="1.2"
          />
          <line x1={w * 0.5} y1={height * 0.16} x2={w * 0.5} y2={height * 0.62} stroke={pal.accent} strokeOpacity="0.4" />
        </g>
      )}
      {motif === 3 && (
        <g opacity="0.55">
          <path
            d={`M ${w * 0.2} ${height * 0.54} Q ${w * 0.5} ${height * 0.14} ${w * 0.8} ${height * 0.54}`}
            fill={pal.secondary}
            stroke={pal.accent}
            strokeWidth="1.4"
          />
          <line x1={w * 0.2} y1={height * 0.54} x2={w * 0.8} y2={height * 0.54} stroke={pal.accent} strokeWidth="1" />
        </g>
      )}

      {/* Top Meta Bar */}
      <text
        x={32}
        y={34}
        fill={pal.accent}
        fontSize="10"
        fontFamily="monospace"
        letterSpacing="1.8"
      >
        {badge || (variant === 'tv' ? 'SERIES ARCHIVE' : variant === 'director' ? 'AUTEUR DOSSIER' : 'CINEMA ARCHIVE')}
      </text>
      {year !== undefined && (
        <text
          x={w - 32}
          y={34}
          textAnchor="end"
          fill={pal.ink}
          fillOpacity="0.78"
          fontSize="11"
          fontFamily="monospace"
        >
          {year}
        </text>
      )}

      {/* Bottom Editorial Typography Plate */}
      <rect x={23} y={height - 102} width={w - 46} height={87} fill={pal.bg} fillOpacity="0.92" />
      <line x1={32} y1={height - 96} x2={w - 32} y2={height - 96} stroke={pal.accent} strokeWidth="1.2" strokeOpacity="0.65" />

      <text
        x={32}
        y={height - 64}
        fill={pal.ink}
        fontSize={aspect === 'wide' ? '20' : '17'}
        fontWeight="700"
        fontFamily="Georgia, serif"
      >
        {shortTitle}
      </text>

      {shortSub && (
        <text
          x={32}
          y={height - 44}
          fill={pal.ink}
          fillOpacity="0.66"
          fontSize="10.5"
          fontFamily="sans-serif"
        >
          {shortSub}
        </text>
      )}

      {region && (
        <text
          x={32}
          y={height - 25}
          fill={pal.accent}
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="1.2"
        >
          {region}
        </text>
      )}
    </svg>
  );
};
