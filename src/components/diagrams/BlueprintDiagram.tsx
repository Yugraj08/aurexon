import type { BlueprintDiagramId } from '@/cms/types';

interface BlueprintDiagramProps {
  diagramId: BlueprintDiagramId;
  className?: string;
}

interface DiagramNode {
  x: number;
  y: number;
  w: number;
  h: number;
  code: string;
  label: string;
  highlight?: boolean;
}

interface DiagramConfig {
  caption: string;
  nodes: DiagramNode[];
  paths: string[];
}

const DIAGRAM_REGISTRY: Record<BlueprintDiagramId, DiagramConfig> = {
  'growth-pipeline': {
    caption: 'LINKEDIN ABM // LEAD SCORING -> ERP DEAL ROOM',
    nodes: [
      { x: 16, y: 24, w: 96, h: 42, code: 'SRC_01', label: 'LinkedIn Ads' },
      { x: 152, y: 24, w: 108, h: 42, code: 'WEB_02', label: 'ROI Calc Portal', highlight: true },
      { x: 152, y: 102, w: 108, h: 42, code: 'ENG_03', label: 'Intent Enricher' },
      { x: 300, y: 64, w: 104, h: 42, code: 'ERP_04', label: 'ERP Pipeline', highlight: true },
    ],
    paths: [
      'M112 45 H152',
      'M206 66 V102',
      'M260 45 H280 V85 H300',
      'M260 123 H280 V85',
    ],
  },
  'headless-web': {
    caption: 'EDGE CACHE // SUB-400MS PORTAL -> CRM SYNC',
    nodes: [
      { x: 16, y: 62, w: 96, h: 44, code: 'CDN_01', label: 'Edge Network' },
      { x: 148, y: 24, w: 112, h: 42, code: 'APP_02', label: 'Custom React UI', highlight: true },
      { x: 148, y: 102, w: 112, h: 42, code: 'AEO_03', label: 'JSON-LD Graph' },
      { x: 298, y: 62, w: 106, h: 44, code: 'API_04', label: 'Webhook Broker', highlight: true },
    ],
    paths: [
      'M112 84 H130 V45 H148',
      'M112 84 H130 V123 H148',
      'M260 45 H280 V84 H298',
      'M260 123 H280 V84',
    ],
  },
  'erp-sync': {
    caption: 'OMNI-CHANNEL ORDERS -> REAL-TIME ERP LEDGER',
    nodes: [
      { x: 16, y: 24, w: 98, h: 42, code: 'ADS_01', label: 'Meta CAPI' },
      { x: 16, y: 102, w: 98, h: 42, code: 'CHK_02', label: 'Checkout API' },
      { x: 152, y: 62, w: 112, h: 44, code: 'BUS_03', label: 'Event Queue', highlight: true },
      { x: 300, y: 62, w: 104, h: 44, code: 'SYS_04', label: 'ERP Core', highlight: true },
    ],
    paths: [
      'M114 45 H132 V84 H152',
      'M114 123 H132 V84',
      'M264 84 H300',
    ],
  },
  omnichannel: {
    caption: 'META + SEARCH -> UNIFIED ATTRIBUTION MATRIX',
    nodes: [
      { x: 16, y: 24, w: 98, h: 42, code: 'IG_01', label: 'IG Reels Ads' },
      { x: 16, y: 102, w: 98, h: 42, code: 'SEM_02', label: 'Search Intent' },
      { x: 154, y: 62, w: 108, h: 44, code: 'LP_03', label: 'Dynamic Quiz', highlight: true },
      { x: 298, y: 62, w: 106, h: 44, code: 'REV_04', label: 'ROAS Ledger', highlight: true },
    ],
    paths: [
      'M114 45 H134 V84 H154',
      'M114 123 H134 V84',
      'M262 84 H298',
    ],
  },
  'realtime-data': {
    caption: 'TELEMETRY INGEST -> AUTOMATED DISPATCH',
    nodes: [
      { x: 16, y: 62, w: 96, h: 44, code: 'WH_01', label: 'Form Telemetry' },
      { x: 150, y: 24, w: 112, h: 42, code: 'RTE_02', label: 'Lead Scorer', highlight: true },
      { x: 150, y: 102, w: 112, h: 42, code: 'INV_03', label: 'Stock Sync' },
      { x: 298, y: 62, w: 106, h: 44, code: 'OPS_04', label: 'Auto Invoice', highlight: true },
    ],
    paths: [
      'M112 84 H132 V45 H150',
      'M112 84 H132 V123 H150',
      'M262 45 H280 V84 H298',
      'M262 123 H280 V84',
    ],
  },
};

export function BlueprintDiagram({ diagramId, className = '' }: BlueprintDiagramProps) {
  const config = DIAGRAM_REGISTRY[diagramId];

  return (
    <div
      className={`border border-[rgba(229,195,156,0.14)] bg-[#050506] p-3 ${className}`}
      aria-label={config.caption}
    >
      <div className="mb-2 flex items-center justify-between border-b border-[rgba(229,195,156,0.12)] pb-2 font-mono text-[10px] tracking-[0.08em] text-[#635E58]">
        <span>{config.caption}</span>
        <span className="text-[#E5C39C]">LIVE TOPOLOGY</span>
      </div>
      <svg
        viewBox="0 0 420 168"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${diagramId}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(229,195,156,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="420" height="168" fill={`url(#grid-${diagramId})`} />

        {/* Signal routing connectors */}
        {config.paths.map((d, idx) => (
          <g key={idx}>
            <path d={d} stroke="rgba(229,195,156,0.18)" strokeWidth="1.5" />
            <path
              d={d}
              stroke="#E5C39C"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Architecture nodes */}
        {config.nodes.map((node) => (
          <g key={node.code}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx="4"
              fill={node.highlight ? '#14110E' : '#0E0C0A'}
              stroke={
                node.highlight
                  ? 'rgba(229, 195, 156, 0.55)'
                  : 'rgba(229, 195, 156, 0.18)'
              }
              strokeWidth="1"
            />
            <text
              x={node.x + 8}
              y={node.y + 15}
              fill={node.highlight ? '#E5C39C' : '#9E9890'}
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              {node.code}
            </text>
            <text
              x={node.x + 8}
              y={node.y + 31}
              fill="#F5F2ED"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
