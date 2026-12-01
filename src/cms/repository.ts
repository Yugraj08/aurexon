import navigationData from './collections/navigation.json';
import servicesData from './collections/services.json';
import caseStudiesData from './collections/caseStudies.json';
import processData from './collections/process.json';
import faqsData from './collections/faqs.json';
import insightsData from './collections/insights.json';
import officesData from './collections/offices.json';
import metricsData from './collections/metrics.json';

import type {
  CaseStudyBlueprint,
  DifferentiatorPillar,
  FaqItem,
  GlobalOfficeHub,
  InsightArticle,
  KpiMetric,
  NavigationCollection,
  ProcessStage,
  ServiceModule,
} from './types';

export function getNavigation(): NavigationCollection {
  return navigationData as NavigationCollection;
}

export function getServices(): ServiceModule[] {
  return servicesData as ServiceModule[];
}

export function getCaseStudies(): CaseStudyBlueprint[] {
  return caseStudiesData as CaseStudyBlueprint[];
}

export function getProcessStages(): ProcessStage[] {
  return processData as ProcessStage[];
}

export function getFaqs(): FaqItem[] {
  return faqsData as FaqItem[];
}

export function getInsights(): InsightArticle[] {
  return insightsData as InsightArticle[];
}

export function getOffices(): GlobalOfficeHub[] {
  return officesData as GlobalOfficeHub[];
}

export function getKpiMetrics(): KpiMetric[] {
  return metricsData.kpis as KpiMetric[];
}

export function getDifferentiators(): DifferentiatorPillar[] {
  return metricsData.differentiators as DifferentiatorPillar[];
}
