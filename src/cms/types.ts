export type NavCategoryKey = 'capabilities' | 'solutions' | 'blueprints' | 'process';

export interface NavSubItem {
  id: string;
  index: string;
  label: string;
  href: string;
  outcomeSubtitle: string;
  badge?: string;
}

export interface NavGroup {
  id: NavCategoryKey;
  label: string;
  description: string;
  items: NavSubItem[];
}

export interface NavigationCollection {
  brandName: string;
  brandTagline: string;
  primaryCtaLabel: string;
  groups: NavGroup[];
}

export type ServiceActionVerb =
  | 'ACQUIRE'
  | 'AMPLIFY'
  | 'CONVERT'
  | 'OPERATE'
  | 'CONNECT'
  | 'SCALE';

export interface ServiceMetric {
  value: string;
  label: string;
}

export interface ServiceModule {
  id: string;
  index: string;
  actionVerb: ServiceActionVerb;
  title: string;
  pillar: 'Acquire' | 'Convert' | 'Operate';
  tagline: string;
  description: string;
  deliverables: string[];
  metrics: ServiceMetric[];
  techStack: string[];
  ctaText: string;
}

export type BlueprintDiagramId =
  | 'growth-pipeline'
  | 'headless-web'
  | 'erp-sync'
  | 'omnichannel'
  | 'realtime-data';

export interface CaseStudyOutcome {
  metric: string;
  description: string;
}

export interface CaseStudyBlueprint {
  id: string;
  slug: string;
  index: string;
  clientCode: string;
  industry: string;
  headlineMetric: string;
  headlineMetricLabel: string;
  title: string;
  overview: string;
  bottleneck: string;
  architectureSolution: string;
  outcomes: CaseStudyOutcome[];
  diagramId: BlueprintDiagramId;
  tags: string[];
  deepDiveSections: {
    heading: string;
    body: string;
  }[];
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  duration: string;
  focus: string;
  deliverables: string[];
  telemetryMetric: string;
  systemCheckpoint: string;
}

export interface FaqItem {
  id: string;
  index: string;
  category: 'Architecture' | 'Growth & Attribution' | 'ERP & Security' | 'Engagement';
  question: string;
  answer: string;
  details: string[];
}

export interface InsightArticle {
  id: string;
  slug: string;
  index: string;
  tag: string;
  title: string;
  abstract: string;
  readTime: string;
  date: string;
  authors: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface GlobalOfficeHub {
  id: string;
  city: string;
  country: string;
  regionCode: string;
  tzLabel: string;
  timeZone: string;
  coordinates: string;
  status: 'Global HQ' | 'Regional Lab' | 'Delivery Node';
}

export interface KpiMetric {
  id: string;
  index: string;
  numericTarget: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  title: string;
  description: string;
}

export interface DifferentiatorPillar {
  index: string;
  code: string;
  title: string;
  problemEliminated: string;
  description: string;
  proofBadge: string;
}
