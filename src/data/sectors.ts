import type { ContactNeedKey } from "@/data/services";
import { siteContent } from "@/data/siteContent";

export type RecommendedPractice = {
  serviceId: string;
  rationale: string;
};

export type Sector = {
  id: string;
  name: string;
  icon: "landmark" | "building" | "heart-pulse";
  href: string;
  description: string;
  overview: string;
  executiveBrief: string[];
  challenges: string[];
  focusAreas: string[];
  helpWith: string[];
  recommendedPractices: RecommendedPractice[];
  governanceGuardrails: string[];
  startingPoint: string;
  startingDuration: string;
  startingSummary: string;
  contactNeed: ContactNeedKey;
  standards: string[];
};

const icons: Record<string, Sector["icon"]> = {
  "financial-services": "landmark",
  insurance: "building",
  healthcare: "heart-pulse",
};

const sectorDetailsById: Record<
  string,
  Omit<
    Sector,
    "id" | "name" | "icon" | "href" | "description" | "helpWith" | "standards"
  >
> = {
  "financial-services": {
    overview:
      "Support modernization for wealth management and banking-related platforms while preserving delivery continuity and secure system integration.",
    executiveBrief: [
      "Wealth management and banking-related organizations often rely on mature Java and .NET platforms that process high-value account workflows, advisor portals and reporting feeds. While the underlying business logic remains sound, tightly coupled legacy layers make new digital features, API partnerships and cloud migrations risky to execute with junior-heavy teams.",
      "CloudBridge pairs senior enterprise architects with hands-on full-stack engineers who understand both established Java/.NET estates and modern Azure/AWS architecture. We modernize core services incrementally, harden API and identity boundaries with OAuth2/OIDC and Microsoft Entra ID, and leave every engagement backed by automated tests and thorough runbook documentation.",
    ],
    challenges: [
      "Long-lived monoliths where advisor-facing UI logic, business calculations and direct database calls are tightly interwoven.",
      "Fragmented integration across internal ledgers, custodian feeds and partner endpoints lacking consistent OpenAPI contracts.",
      "Security and audit pressure requiring repeatable OWASP remediation, centralized secret vaults and least-privilege access.",
      "Growing interest in AI productivity tools that cannot move forward without strict secret redaction and data-handling guardrails.",
    ],
    focusAreas: [
      "Modernizing legacy Java and .NET applications",
      "Secure API and integration architecture",
      "Azure and AWS migration planning",
      "Automated testing and release quality",
    ],
    recommendedPractices: [
      {
        serviceId: "application-modernization",
        rationale:
          "Incrementally decouple advisor portals and core processing workflows into Spring Boot or .NET 8 services with Angular front ends.",
      },
      {
        serviceId: "api-integration",
        rationale:
          "Replace brittle point-to-point database links with governed OpenAPI gateways, BFF layers and resilient event messaging.",
      },
      {
        serviceId: "security-identity",
        rationale:
          "Standardize enterprise SSO/MFA via Entra ID, enforce OAuth2/OIDC scopes and remediate OWASP Top 10 findings.",
      },
      {
        serviceId: "cloud-migration",
        rationale:
          "Design auditable Azure or AWS landing zones with Terraform/Bicep and containerize workloads in controlled waves.",
      },
    ],
    governanceGuardrails: [
      "Two-week Agile sprint demos and transparent weekly status reports for engineering and business stakeholders.",
      "Automated test coverage of at least 80% on modernized business logic plus CI/CD quality gates from sprint one.",
      "Security controls aligned with OWASP Top 10 (web, API and LLM), OAuth2/OIDC and the NIST AI Risk Management Framework.",
      "Full design documentation, operational runbooks and structured knowledge-transfer sessions prior to handover.",
    ],
    startingPoint: "Modernization Assessment",
    startingDuration: "3 weeks",
    startingSummary:
      "Application inventory, architecture review, target design, phased roadmap and delivery cost estimate tailored to your platform.",
    contactNeed: "modernization-assessment",
  },
  insurance: {
    overview:
      "Modernize policy, claims and supporting platforms while connecting legacy systems, reducing delivery friction and preparing teams for responsible AI adoption.",
    executiveBrief: [
      "Insurance carriers, MGAs and administrators frequently run policy administration, underwriting and claims portals on Struts/JSP, ASP.NET Web Forms, WCF and legacy SOAP services. Because those systems hold decades of state-specific rules and partner integrations, rewriting them wholesale creates unacceptable disruption.",
      "CloudBridge specializes in bridging legacy insurance stacks to modern microservices, API-first integration layers and guardrailed AI workflows. Our senior engineers wrap existing SOAP services and databases behind clean OpenAPI boundaries while steadily migrating high-change modules to Spring Boot or ASP.NET Core with Angular.",
    ],
    challenges: [
      "Critical underwriting, policy and claims screens anchored in aging Struts/JSP, ASP.NET Web Forms or WCF tiers.",
      "Complex integration dependencies spanning legacy SOAP endpoints, stored procedures and external distribution partners.",
      "Slow manual regression cycles prior to rate, rule or workflow updates across multiple lines of business.",
      "Desire to speed up developer productivity and internal policy-document search with AI without exposing policyholder data.",
    ],
    focusAreas: [
      "Struts/JSP and ASP.NET Web Forms modernization",
      "WCF, SOAP and legacy database integration",
      "API-first workflow design",
      "Guardrailed AI adoption",
    ],
    recommendedPractices: [
      {
        serviceId: "application-modernization",
        rationale:
          "Move Struts/JSP, Web Forms and WCF modules step-by-step onto maintainable .NET 8 or Spring Boot microservices.",
      },
      {
        serviceId: "api-integration",
        rationale:
          "Bridge legacy SOAP services and relational schemas into modern REST/OpenAPI portals and Service Bus/MQ event streams.",
      },
      {
        serviceId: "quality-engineering",
        rationale:
          "Automate UI, API and regression suites (Playwright, Karate, REST Assured) so rate and rule updates release safely.",
      },
      {
        serviceId: "ai-engineering",
        rationale:
          "Pilot RAG knowledge bases and MCP integrations with secret redaction, prompt-injection guards and read-only source citations.",
      },
    ],
    governanceGuardrails: [
      "Incremental migration sequencing that keeps existing policy and claims workflows operating cleanly throughout transition.",
      "Peer code review, automated security scans and CI/CD test gates built into every sprint.",
      "AI pilots structured around OWASP LLM Top 10 safeguards and NIST AI Risk Management Framework guidance.",
      "Dedicated handover documentation, hypercare support and optional post-go-live managed retainers.",
    ],
    startingPoint: "Modernization Assessment",
    startingDuration: "3 weeks",
    startingSummary:
      "Detailed estate inventory, legacy SOAP/WCF integration mapping, target design and sequenced modernization roadmap.",
    contactNeed: "modernization-assessment",
  },
  healthcare: {
    overview:
      "Improve the reliability and interoperability of business-critical healthcare applications while applying secure engineering and data-protection principles.",
    executiveBrief: [
      "Healthcare technology teams balance continuous operational reliability with strict expectations around data protection, identity governance and cross-system interoperability. Aging internal applications, manual deployment steps and brittle integration scripts increase operational fragility when clinical or administrative teams depend on consistent uptime.",
      "CloudBridge brings senior architects and quality engineers who prioritize reliability, security by design and maintainable documentation. We modernize core Java and .NET platforms, strengthen automated testing and CI/CD pipelines, and design AI knowledge-base workflows with strict data-protection boundaries.",
    ],
    challenges: [
      "Operational reliance on business-critical applications that lack automated regression coverage and standardized observability.",
      "Point-to-point system interfaces that make cross-application data exchange slow to change and difficult to audit.",
      "Legacy authentication and credential handling needing modernization to centralized SSO, MFA and secrets vaults.",
      "Evaluating AI tooling for engineering and internal knowledge workflows while maintaining strict data-protection controls.",
    ],
    focusAreas: [
      "Business-critical application reliability",
      "Secure system interoperability",
      "Cloud and API modernization",
      "AI adoption with data protection",
    ],
    recommendedPractices: [
      {
        serviceId: "quality-engineering",
        rationale:
          "Establish deterministic UI, API and Gatling performance baselines to protect uptime across critical workflows.",
      },
      {
        serviceId: "api-integration",
        rationale:
          "Standardize secure REST/OpenAPI interfaces and gateway controls across disparate internal systems.",
      },
      {
        serviceId: "security-identity",
        rationale:
          "Harden authentication with Entra ID SSO/MFA, OAuth2/OIDC, Key Vault/CyberArk and OWASP vulnerability remediation.",
      },
      {
        serviceId: "ai-engineering",
        rationale:
          "Implement isolated, citation-backed RAG and Copilot workflows built with redaction and strict read-only tool controls.",
      },
    ],
    governanceGuardrails: [
      "Least-privilege access, encrypted transit/storage defaults and centralized secrets governance from sprint one.",
      "Synthetic test fixtures and isolated QA pipelines so sensitive records remain protected outside production.",
      "Frameworks applied throughout delivery: OWASP Top 10 (web, API and LLM), OAuth2/OIDC and NIST AI RMF.",
      "Comprehensive architecture runbooks, knowledge-transfer sessions and optional post-launch support retainers.",
    ],
    startingPoint: "Modernization Assessment",
    startingDuration: "3 weeks",
    startingSummary:
      "End-to-end reliability, security and architecture review yielding a phased modernization and stabilization plan.",
    contactNeed: "modernization-assessment",
  },
};

export const sectors: Sector[] = siteContent.sectors.map((sector) => {
  const details = sectorDetailsById[sector.id];
  return {
    id: sector.id,
    name: sector.name,
    icon: icons[sector.id],
    href: `/sectors/${sector.id}`,
    description:
      "includes" in sector && typeof sector.includes === "string"
        ? sector.includes
        : "",
    overview: details?.overview ?? "",
    executiveBrief: details?.executiveBrief ?? [],
    challenges: details?.challenges ?? [],
    focusAreas: details?.focusAreas ?? [],
    helpWith: sector.helpWith,
    recommendedPractices: details?.recommendedPractices ?? [],
    governanceGuardrails: details?.governanceGuardrails ?? [],
    startingPoint: details?.startingPoint ?? "Modernization Assessment",
    startingDuration: details?.startingDuration ?? "3 weeks",
    startingSummary: details?.startingSummary ?? "",
    contactNeed: details?.contactNeed ?? "modernization-assessment",
    standards: sector.standards,
  };
});

export const frameworksWeUse = siteContent.frameworksWeUse;

export function getSectorById(sectorId: string) {
  return sectors.find((sector) => sector.id === sectorId);
}
