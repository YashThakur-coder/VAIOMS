import React, { useId } from 'react';

export type LogoVariant =
  | 'default'
  | 'primary'
  | 'horizontal'
  | 'symbol'
  | 'monochrome'
  | 'dark';

export type LogoLayout = 'horizontal' | 'primary' | 'symbol';

interface LogoProps {
  className?: string;
  variant?: LogoVariant;
  layout?: LogoLayout;
  style?: React.CSSProperties;
  title?: string;
}

/**
 * VAIMOS "Hyperbolic Nexus" Brand Identity System.
 * Supports primary (stacked), horizontal, standalone symbol, monochrome, and dark-surface variants.
 */
const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'default',
  layout,
  style,
  title = 'VAIMOS',
}) => {
  const uid = useId().replace(/:/g, '');

  const isMonochrome = variant === 'monochrome';
  const resolvedLayout: LogoLayout =
    layout ??
    (variant === 'primary'
      ? 'primary'
      : variant === 'symbol'
        ? 'symbol'
        : 'horizontal');

  const maskId = `vaimos-mask-${uid}`;
  const steelGradId = `vaimos-steel-${uid}`;
  const cyanGradId = `vaimos-cyan-${uid}`;
  const arcGradId = `vaimos-arc-${uid}`;

  const leftBladeFill = isMonochrome ? 'currentColor' : `url(#${steelGradId})`;
  const rightBladeFill = isMonochrome ? 'currentColor' : `url(#${cyanGradId})`;
  const arcStroke = isMonochrome ? 'currentColor' : `url(#${arcGradId})`;
  const rearArcStroke = isMonochrome ? 'currentColor' : '#00D4FF';
  const rearArcOpacity = isMonochrome ? 0.28 : 0.34;
  const coreFill = isMonochrome ? 'currentColor' : `url(#${cyanGradId})`;
  const wordmarkFill = isMonochrome ? 'currentColor' : '#F8FAFC';

  const renderSymbol = () => (
    <>
      {/* Subtle rear orbital loop behind blades */}
      <path
        d="M 42.5 14.5 C 33.5 9.5, 17 10.5, 8 18.5"
        stroke={rearArcStroke}
        strokeOpacity={rearArcOpacity}
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Converging V-prism blades sculpted cleanly above the orbital channel */}
      <g mask={`url(#${maskId})`}>
        <path d="M 6 9.5 L 15.5 9.5 L 23.4 25.4 L 16.8 27.6 Z" fill={leftBladeFill} />
        <path d="M 46 9.5 L 36.5 9.5 L 28.6 25.4 L 35.2 23.8 Z" fill={rightBladeFill} />
      </g>

      {/* Luminous foreground orbital signal arc inside carved negative-space channel */}
      <path
        d="M 4 28 C 15 32.5, 36.5 29, 48 16.5"
        stroke={arcStroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Quantum singularity core diamond at base vertex */}
      <path d="M 26 32.5 L 31.2 39 L 26 45.5 L 20.8 39 Z" fill={coreFill} />
    </>
  );

  const viewBox =
    resolvedLayout === 'symbol'
      ? '0 0 52 52'
      : resolvedLayout === 'primary'
        ? '0 0 220 112'
        : '0 0 226 48';

  return (
    <svg
      className={`vaimos-logo ${className}`}
      viewBox={viewBox}
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
      style={{
        display: 'block',
        color: '#FFFFFF',
        ...style,
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="52" height="52">
          <rect x="0" y="0" width="52" height="52" fill="#FFFFFF" />
          <path
            d="M 4 28 C 15 32.5, 36.5 29, 48 16.5"
            stroke="#000000"
            strokeWidth="6.4"
            strokeLinecap="round"
            fill="none"
          />
        </mask>

        {!isMonochrome && (
          <>
            <linearGradient id={steelGradId} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id={cyanGradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#00FF9D" />
            </linearGradient>
            <linearGradient id={arcGradId} x1="0" y1="0.7" x2="1" y2="0.2">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.45" />
              <stop offset="52%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#00FF9D" />
            </linearGradient>
          </>
        )}
      </defs>

      {resolvedLayout === 'symbol' && <g>{renderSymbol()}</g>}

      {resolvedLayout === 'horizontal' && (
        <>
          <g transform="translate(2, 2) scale(0.846)">{renderSymbol()}</g>
          <text
            x="56"
            y="33.5"
            fill={wordmarkFill}
            fontFamily="'Space Grotesk', 'Inter', system-ui, sans-serif"
            fontWeight="700"
            fontSize="27"
            letterSpacing="5.5"
          >
            VAIOMS
          </text>
        </>
      )}

      {resolvedLayout === 'primary' && (
        <>
          <g transform="translate(81, 6) scale(1.115)">{renderSymbol()}</g>
          <text
            x="112"
            y="96"
            textAnchor="middle"
            fill={wordmarkFill}
            fontFamily="'Space Grotesk', 'Inter', system-ui, sans-serif"
            fontWeight="700"
            fontSize="28"
            letterSpacing="6.5"
          >
            VAIOMS
          </text>
        </>
      )}
    </svg>
  );
};

export default Logo;
