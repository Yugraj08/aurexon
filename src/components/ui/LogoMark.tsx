import { useId } from 'react';

interface LogoMarkProps {
  className?: string;
  size?: number;
  showWordmark?: boolean;
  appIconFrame?: boolean;
}

/**
 * Official Aurexon Brand Mark & Wordmark Lockup:
 * - Precision collinear crossbar-free "A" sliced cleanly along the orbital swoosh path
 * - Sweeping tapered bronze-to-champagne crescent swoosh + upper hairline orbit + 4-point starlight flare
 * - Wide geometric "Λ U R E X O N" wordmark with 3-bar metallic Champagne Gold "E"
 * - Sub-tagline "BUILD · INNOVATE · GROW"
 */
export function LogoMark({
  className = '',
  size = 42,
  showWordmark = false,
  appIconFrame = false,
}: LogoMarkProps) {
  const uid = useId();
  const pearlGradId = `ax-pearl-${uid}`;
  const rightLegGradId = `ax-leg-${uid}`;
  const swooshGradId = `ax-swoosh-${uid}`;
  const starGlowId = `ax-glow-${uid}`;
  const rimGradId = `ax-rim-${uid}`;
  const eBarGradId = `ax-ebar-${uid}`;

  const symbolHeight = Math.round(size * 0.84);

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <svg
        width={size}
        height={appIconFrame ? size : symbolHeight}
        viewBox={appIconFrame ? '0 0 100 100' : '0 4 100 84'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Aurexon Official Logo"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={pearlGradId}
            x1="29"
            y1="10"
            x2="63"
            y2="50"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF8EE" />
            <stop offset="55%" stopColor="#F5F2ED" />
            <stop offset="100%" stopColor="#DEC2A1" />
          </linearGradient>

          <linearGradient
            id={rightLegGradId}
            x1="57"
            y1="40"
            x2="81"
            y2="75"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#B8895A" />
            <stop offset="50%" stopColor="#EBD2B4" />
            <stop offset="100%" stopColor="#FFF8EE" />
          </linearGradient>

          <linearGradient
            id={swooshGradId}
            x1="15"
            y1="69"
            x2="87"
            y2="21"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#B8895A" />
            <stop offset="45%" stopColor="#E5C39C" />
            <stop offset="85%" stopColor="#F8E4C8" />
            <stop offset="100%" stopColor="#FFF8EE" />
          </linearGradient>

          <radialGradient
            id={starGlowId}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(86 21.5) scale(11)"
          >
            <stop offset="0%" stopColor="#FFF8EE" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#E5C39C" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E5C39C" stopOpacity="0" />
          </radialGradient>

          {appIconFrame ? (
            <linearGradient
              id={rimGradId}
              x1="6"
              y1="94"
              x2="94"
              y2="6"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E5C39C" stopOpacity="0.88" />
              <stop offset="38%" stopColor="#B8895A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#E5C39C" stopOpacity="0.12" />
            </linearGradient>
          ) : null}
        </defs>

        {appIconFrame ? (
          <rect
            x="2"
            y="2"
            width="96"
            height="96"
            rx="22"
            fill="#050506"
            stroke={`url(#${rimGradId})`}
            strokeWidth="1.5"
          />
        ) : null}

        <g transform={appIconFrame ? 'translate(0, 6)' : undefined}>
          {/* Fine orbital hairline ring behind the A */}
          <path
            d="M27.5 52C32 33.5 46 17.5 66.5 16"
            stroke="rgba(229, 195, 156, 0.24)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          {/* Upper A arch + left diagonal leg (collinear, cleanly terminated above swoosh) */}
          <path
            d="M47.6 12.1C48.9 9.8 51.9 9.8 53.2 12.1L62.5 31.5C59.8 33.2 57.1 35.1 54.4 37.3L50.8 24.4C50.4 23.1 48.6 23.1 48.0 24.3L38.6 45.2C35.2 46.8 32.1 48.4 29.4 50.1L47.6 12.1Z"
            fill={`url(#${pearlGradId})`}
          />

          {/* Lower-right flared A leg (collinear below the swoosh gap) */}
          <path
            d="M56.4 45.8C59.4 43.7 62.4 41.7 65.4 39.9L80.6 71.7C81.5 73.6 80.1 75.8 78.0 75.8H70.4C68.6 75.8 67.0 74.7 66.2 73.1L56.4 45.8Z"
            fill={`url(#${rightLegGradId})`}
          />

          {/* Sweeping orbital crescent swoosh passing diagonally across the negative-space gap */}
          <path
            d="M24.2 56.2C17.8 61.1 14.5 65.5 16.2 68.5C18.4 72.3 28.8 69.3 43.2 60.1C57.6 50.9 73.2 36.6 85.8 21.8C72.4 34.4 56.4 46.7 41.6 55.2C29.1 62.3 20.8 64.7 19.7 62.7C19.1 61.5 20.9 59.0 24.2 56.2Z"
            fill={`url(#${swooshGradId})`}
          />

          {/* Specular starlight halo & sharp 4-point flare */}
          <circle cx="86" cy="21.5" r="10.5" fill={`url(#${starGlowId})`} />
          <path
            d="M86 13.2L87.4 20.1L94.3 21.5L87.4 22.9L86 29.8L84.6 22.9L77.7 21.5L84.6 20.1L86 13.2Z"
            fill="#FFF8EE"
          />
        </g>
      </svg>

      {showWordmark ? (
        <div className="flex flex-col leading-none">
          <svg
            width="162"
            height="14"
            viewBox="0 0 262 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="AUREXON"
            className="block h-[13px] w-auto sm:h-[14px]"
          >
            <defs>
              <linearGradient
                id={eBarGradId}
                x1="112"
                y1="2"
                x2="136"
                y2="20"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#B8895A" />
                <stop offset="55%" stopColor="#E5C39C" />
                <stop offset="100%" stopColor="#FFF8EE" />
              </linearGradient>
            </defs>

            {/* Λ */}
            <path
              d="M1.5 20L11.8 2.2C12.3 1.3 13.7 1.3 14.2 2.2L24.5 20H20.4L13 6.8L5.6 20H1.5Z"
              fill="#F5F2ED"
            />
            {/* U */}
            <path
              d="M39 2H42.6V13.8C42.6 15.8 44 17.1 46.4 17.1H53.6C56 17.1 57.4 15.8 57.4 13.8V2H61V14.2C61 17.8 58.2 20.2 53.8 20.2H46.2C41.8 20.2 39 17.8 39 14.2V2Z"
              fill="#F5F2ED"
            />
            {/* R */}
            <path
              d="M76 2H90.8C94.9 2 97.6 4.2 97.6 7.8C97.6 11 95.3 13.1 91.7 13.4L98 20H93.3L87.5 13.6H79.6V20H76V2ZM79.6 5.1V10.6H90.4C92.7 10.6 94 9.6 94 7.8C94 6.1 92.7 5.1 90.4 5.1H79.6Z"
              fill="#F5F2ED"
            />
            {/* E (3 equal-width metallic Champagne Gold bars) */}
            <rect x="112" y="2" width="24" height="3.2" rx="1" fill={`url(#${eBarGradId})`} />
            <rect x="112" y="9.4" width="24" height="3.2" rx="1" fill={`url(#${eBarGradId})`} />
            <rect x="112" y="16.8" width="24" height="3.2" rx="1" fill={`url(#${eBarGradId})`} />
            {/* X */}
            <path
              d="M150.5 2H155.1L162.5 9.1L169.9 2H174.5L165.1 11L174.8 20H170.2L162.5 12.7L154.8 20H150.2L159.9 11L150.5 2Z"
              fill="#F5F2ED"
            />
            {/* O */}
            <rect
              x="189.8"
              y="3.6"
              width="20.4"
              height="14.8"
              rx="5.5"
              stroke="#F5F2ED"
              strokeWidth="3.2"
            />
            {/* N */}
            <path
              d="M226 2H230.1L243.4 15.2V2H247V20H242.9L229.6 6.8V20H226V2Z"
              fill="#F5F2ED"
            />
          </svg>

          <div className="mt-1.5 flex items-center gap-2 font-sans text-[8.5px] font-medium tracking-[0.26em] text-[#9E9890] sm:text-[9px]">
            <span>BUILD</span>
            <span className="text-[#E5C39C]">·</span>
            <span>INNOVATE</span>
            <span className="text-[#E5C39C]">·</span>
            <span>GROW</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
