import { siteContent } from "@/data/siteContent";

export type DeliveryPhase = {
  phase: string;
  title: string;
  description: string;
};

export type ContactNeedKey =
  | "modernization-assessment"
  | "cloud-migration"
  | "ai-adoption"
  | "training"
  | "other";

export type Service = {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  capabilities: string[];
  startingPoint: string;
  startingDuration: string;
  startingSummary: string;
  contactNeed: ContactNeedKey;
  executiveBrief: string[];
  whenToEngage: string[];
  deliveryApproach: DeliveryPhase[];
  qualityAndSecurity: string[];
  deliverablesAndHandover: string[];
  relatedServiceIds: string[];
};

const serviceDetailsById: Record<
  string,
  Omit<Service, "id" | "name" | "summary" | "stack">
> = {
  "application-modernization": {
    capabilities: [
      "Modernization discovery and target architecture",
      "Incremental strangler-fig delivery with phased migration planning",
      "Spring Boot 3/4, .NET 8 and Angular service & UI foundations",
      "Automated regression coverage and parallel-run validation",
    ],
    startingPoint: "Modernization Assessment",
    startingDuration: "3 weeks",
    startingSummary:
      "An application inventory, architecture review, target design, phased roadmap and delivery effort estimate before writing production code.",
    contactNeed: "modernization-assessment",
    executiveBrief: [
      "Business-critical platforms built on Struts/JSP, ASP.NET Web Forms, WCF, iBATIS or ADO.NET often carry decades of embedded business rules alongside brittle deployment coupling. Replacing everything in a high-risk big-bang rewrite routinely stalls delivery and strains internal engineering capacity.",
      "CloudBridge assigns senior architects who work fluently across both legacy Java/.NET codebases and modern Spring Boot 3/4, .NET 8 and Angular architectures. We decompose monoliths incrementally around bounded business domains so critical workflows continue running without disruption while your team gains maintainable services.",
    ],
    whenToEngage: [
      "Core policy, claims, wealth or operational workflows still rely on end-of-life frameworks or tight server-rendered coupling.",
      "Release cycles take weeks because changes in one module unpredictably affect unrelated screens or database procedures.",
      "Engineering teams struggle to recruit or retain talent willing to maintain aging Web Forms, WCF or Struts estates.",
      "You need a phased roadmap with clear acceptance criteria rather than an open-ended rewrite.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Inventory & Domain Mapping",
        description:
          "Catalog application dependencies, shared database touchpoints, WCF/SOAP interfaces and high-change modules to establish safe extraction boundaries.",
      },
      {
        phase: "02",
        title: "Incremental Extraction Sprints",
        description:
          "Deliver vertical slices in two-week Agile sprints using Spring Boot or ASP.NET Core services and Angular front ends, paired with CI/CD from sprint one.",
      },
      {
        phase: "03",
        title: "Verification & Controlled Cutover",
        description:
          "Validate behavioral parity with automated UI/API test suites targeting at least 80% coverage, complete runbooks and transition ownership cleanly.",
      },
    ],
    qualityAndSecurity: [
      "Peer code review, static analysis and OWASP Top 10 remediation baked into every pull request.",
      "At least 80% automated test coverage across migrated domain logic and API contracts before cutover.",
      "Clean separation of business logic, data access and identity boundaries to prevent legacy technical debt from carrying forward.",
    ],
    deliverablesAndHandover: [
      "Target architecture blueprints and domain boundary decision records",
      "Production Spring Boot 3/4, .NET 8 and Angular repositories with CI/CD pipelines",
      "Automated UI and API regression suites verifying parity against legacy behavior",
      "Operational runbooks, handover workshops and optional hypercare support",
    ],
    relatedServiceIds: ["api-integration", "cloud-migration", "quality-engineering"],
  },
  "cloud-migration": {
    capabilities: [
      "Azure and AWS workload readiness and landing zone review",
      "Containerization with Docker, AKS, AWS Fargate and Azure Container Apps",
      "Repeatable Infrastructure as Code using Terraform and Bicep",
      "Right-sized cloud topology and total-cost-of-ownership (TCO) modeling",
    ],
    startingPoint: "Cloud Readiness Assessment",
    startingDuration: "2–3 weeks",
    startingSummary:
      "A workload analysis, Azure or AWS target architecture, sequenced migration waves and clear TCO cost model.",
    contactNeed: "cloud-migration",
    executiveBrief: [
      "Lifting legacy virtual machines straight into Azure or AWS without revisiting networking, identity, deployment automation or operational boundaries rarely reduces cost or improves resilience. Regulated organizations need cloud foundations designed for auditability, least privilege and predictable operations from day one.",
      "Our senior cloud architects evaluate each workload across Microsoft Azure and AWS, distinguish between rehost, replatform and containerization candidates, and build reproducible landing zones with Terraform or Bicep so environments stay consistent across development, testing and production.",
    ],
    whenToEngage: [
      "Upcoming hardware refresh cycles, data-center lease exits or capacity constraints require moving workloads to Azure or AWS.",
      "Earlier ad-hoc cloud deployments lack standardized networking, secrets management, tagging or cost controls.",
      "Teams want to adopt managed containers such as AKS, Container Apps or Fargate without creating operational overhead.",
      "Leadership needs an objective migration sequence and cloud TCO model before committing engineering budgets.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Workload & Dependency Discovery",
        description:
          "Assess compute profiles, data flows, latency sensitivity and identity dependencies across candidate workloads to group realistic migration waves.",
      },
      {
        phase: "02",
        title: "Landing Zone & IaC Foundation",
        description:
          "Codify core networking, IAM/Entra ID integration, logging and container runtime platforms using version-controlled Terraform or Bicep modules.",
      },
      {
        phase: "03",
        title: "Wave Execution & Cost Tuning",
        description:
          "Migrate applications in sequenced waves with automated smoke tests, rollback plans, right-sizing checks and team operational handover.",
      },
    ],
    qualityAndSecurity: [
      "Least-privilege access, encrypted transit/storage defaults and centralized key/secret storage from initial landing zone provisioning.",
      "Infrastructure-as-Code peer review and automated validation checks before environment changes reach production.",
      "Explicit rollback procedures and telemetry alerts verified during staged pre-production rehearsals.",
    ],
    deliverablesAndHandover: [
      "Azure or AWS landing zone architecture and Terraform/Bicep module repository",
      "Containerized workload definitions and deployment pipelines",
      "Sequenced migration wave plan and infrastructure TCO baseline",
      "Cloud operations runbooks and knowledge-transfer sessions for internal IT staff",
    ],
    relatedServiceIds: ["security-identity", "devops-cicd", "application-modernization"],
  },
  "api-integration": {
    capabilities: [
      "Contract-first REST and OpenAPI service design",
      "API gateway governance with Azure API Management and AWS API Gateway",
      "Backend-for-frontend (BFF) orchestration and event messaging via Service Bus and MQ",
      "Secure wrappers and adapters for legacy SOAP services and relational databases",
    ],
    startingPoint: "API Security & Quality Review",
    startingDuration: "2 weeks",
    startingSummary:
      "An OWASP API Top 10 review, prioritized findings report and concrete remediation and architecture plan.",
    contactNeed: "other",
    executiveBrief: [
      "In mid-sized regulated enterprises, critical data frequently lives across mainframe queues, SOAP endpoints, legacy relational databases and newer SaaS tools. Point-to-point scripts and undocumented integration jobs slow down new digital initiatives and create fragile failure points.",
      "CloudBridge engineers contract-first API and event integration layers that decouple modern web, mobile and partner consumers from underlying legacy schemas. Using Azure API Management, AWS API Gateway, Service Bus and MQ patterns, we turn brittle integrations into governed, observable interfaces.",
    ],
    whenToEngage: [
      "Customer portals, partner integrations or internal apps depend on direct shared database reads or tightly coupled SOAP/WCF calls.",
      "Existing APIs lack consistent OpenAPI contracts, versioning rules, rate limiting or centralized authentication.",
      "High-volume batch transfers cause timing bottlenecks that should move to reliable asynchronous event messaging.",
      "Security reviews flagged broken object-level authorization, overly permissive endpoints or inconsistent token validation.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Contract & Traffic Blueprinting",
        description:
          "Inventory existing endpoints, legacy SOAP/DB consumers and payload bottlenecks, then establish clean OpenAPI specifications and versioning rules.",
      },
      {
        phase: "02",
        title: "Gateway, BFF & Messaging Build",
        description:
          "Implement gateway policies, backend-for-frontend facades and resilient Service Bus or MQ event flows in two-week sprint increments.",
      },
      {
        phase: "03",
        title: "Contract Testing & Security Hardening",
        description:
          "Automate API functional, contract and OWASP API Top 10 security verification inside CI/CD prior to production traffic cutover.",
      },
    ],
    qualityAndSecurity: [
      "Aligned with OWASP API Security Top 10 controls including object-level authorization, schema validation and rate throttling.",
      "Standardized OAuth2/OIDC token verification at the gateway and service boundaries.",
      "Automated API test coverage using Karate or REST Assured integrated directly into release pipelines.",
    ],
    deliverablesAndHandover: [
      "Versioned OpenAPI specifications and gateway policy configurations",
      "Production BFF services, legacy adapters and asynchronous messaging topologies",
      "Automated API contract and security regression suites",
      "Integration architecture documentation and support runbooks",
    ],
    relatedServiceIds: ["security-identity", "application-modernization", "quality-engineering"],
  },
  "ai-engineering": {
    capabilities: [
      "Grounded RAG knowledge bases over enterprise documentation and codebases",
      "Custom MCP servers connecting GitHub Copilot, Azure OpenAI and Claude safely",
      "LLM security guardrails including secret redaction and prompt-injection defense",
      "Read-only tool boundaries, source citations and measured developer rollouts",
    ],
    startingPoint: "AI Copilot Knowledge Base Pilot",
    startingDuration: "4 weeks",
    startingSummary:
      "Indexed code and documentation, an MCP server for GitHub Copilot, explicit security controls and a practical team usage guide.",
    contactNeed: "ai-adoption",
    executiveBrief: [
      "Regulated organizations want the productivity gains of AI coding assistants and internal knowledge retrieval, but unrestricted public LLM tools create unacceptable exposure around proprietary source code, credentials and sensitive client data.",
      "CloudBridge builds AI systems specifically engineered for regulated environments. We design retrieval-augmented generation (RAG) pipelines and Model Context Protocol (MCP) integrations with secret redaction, prompt-injection safeguards, explicit source citations and read-only tool scopes—grounded in the OWASP Top 10 for LLM Applications and the NIST AI Risk Management Framework.",
    ],
    whenToEngage: [
      "Developers spend excessive time searching across fragmented documentation, legacy codebases and runbooks.",
      "Leadership wants to pilot GitHub Copilot, Azure OpenAI or Claude with formal data-protection boundaries.",
      "Teams need grounded answers backed by verifiable internal citations rather than unverified model completions.",
      "Security and architecture stakeholders require repeatable evaluation and guardrail patterns before wider rollout.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Use-Case & Risk Boundary Definition",
        description:
          "Select high-signal internal repositories or document sets, classify data sensitivity and define strict read-only tool permissions and redaction rules.",
      },
      {
        phase: "02",
        title: "RAG Pipeline & MCP Server Build",
        description:
          "Stand up chunking, indexing, citation formatting and MCP server endpoints tailored for GitHub Copilot, Azure OpenAI or Claude assistants.",
      },
      {
        phase: "03",
        title: "Adversarial Evaluation & Rollout",
        description:
          "Test retrieval accuracy, prompt-injection resilience and secret-leak prevention, then onboard engineering teams with clear usage playbooks.",
      },
    ],
    qualityAndSecurity: [
      "Designed around OWASP Top 10 for LLM Applications and the NIST AI Risk Management Framework.",
      "Automated secret redaction, input sanitization, prompt-injection guards and least-privilege read-only MCP tool execution.",
      "Structured retrieval evaluation baselines to verify grounded citations before production use.",
    ],
    deliverablesAndHandover: [
      "Production RAG indexing pipeline and curated knowledge source configuration",
      "Hardened MCP server integrated with approved AI assistants",
      "Security guardrail configuration, evaluation test suite and governance checklist",
      "Team enablement guide and operational maintenance documentation",
    ],
    relatedServiceIds: ["ai-training", "security-identity", "api-integration"],
  },
  "quality-engineering": {
    capabilities: [
      "Maintainable UI test suites using Playwright, Cypress and Selenium",
      "API and BDD test frameworks using Karate, REST Assured and SpecFlow",
      "Load and performance test baselines powered by Gatling",
      "Deterministic CI/CD quality gates with clear failure diagnostics",
    ],
    startingPoint: "Test Automation Quick Start",
    startingDuration: "4 weeks",
    startingSummary:
      "A reusable UI/API framework, the first 50 automated tests, CI/CD pipeline integration and hands-on team training.",
    contactNeed: "other",
    executiveBrief: [
      "Manual regression cycles before every release create expensive delivery bottlenecks and allow subtle regressions to slip into production. Even teams that have attempted automation often struggle with flaky UI tests, slow feedback loops and suites disconnected from daily pull requests.",
      "CloudBridge treats quality engineering as first-class software architecture. Our senior SDETs and quality architects establish reliable UI, API and performance test foundations built for speed, determinism and long-term maintainability—targeting at least 80% automated coverage on critical workflows.",
    ],
    whenToEngage: [
      "Every production release requires days of manual regression testing across QA and business analysts.",
      "Existing automated tests break frequently due to brittle selectors, shared test data or unstable environments.",
      "An upcoming legacy modernization or cloud migration needs an independent behavioral safety net before refactoring begins.",
      "Teams lack performance baselines to verify API and database behavior under peak operational load.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Risk Coverage & Framework Architecture",
        description:
          "Prioritize critical user journeys and API contracts, select the right tool mix (Playwright, Cypress, Karate, REST Assured or Gatling) and isolate test data.",
      },
      {
        phase: "02",
        title: "High-Signal Suite Implementation",
        description:
          "Deliver parallelizable API and UI tests alongside clear page-object or screen-play abstractions designed for internal team ownership.",
      },
      {
        phase: "03",
        title: "CI Quality Gates & Team Enablement",
        description:
          "Wire automated suites and Gatling baselines into pull-request and release gates, then train QA and developers through pairing and workshops.",
      },
    ],
    qualityAndSecurity: [
      "Deterministic test data isolation and synthetic test fixtures so sensitive production records never enter test environments.",
      "Automated reporting, trace artifacts and screenshot diagnostics on CI failures to eliminate triage guesswork.",
      "Aligned with CloudBridge's standard of at least 80% automated coverage across critical engagement scope.",
    ],
    deliverablesAndHandover: [
      "Version-controlled UI, API and performance automation repository",
      "Executable regression suite integrated directly into CI/CD workflows",
      "Performance baseline reports and threshold configuration",
      "Authoring standards, maintenance documentation and team training sessions",
    ],
    relatedServiceIds: ["devops-cicd", "application-modernization", "api-integration"],
  },
  "devops-cicd": {
    capabilities: [
      "Automated build, test and deployment pipelines in Azure DevOps, GitHub Actions and Jenkins",
      "Pragmatic Git branching, release governance and environment promotion strategies",
      "Zero-downtime deployment patterns and automated rollback safeguards",
      "Code-quality, coverage and security scanning gates via SonarQube",
    ],
    startingPoint: "Delivery pipeline and CI/CD review",
    startingDuration: "2 weeks",
    startingSummary:
      "An assessment of current build, branching, release and quality-gate bottlenecks paired with a concrete automation roadmap.",
    contactNeed: "other",
    executiveBrief: [
      "Fragile manual deployments, inconsistent branching habits and late-night release checklists slow down even skilled engineering teams. When moving code from commit to production depends on tribal knowledge, every release carries unnecessary operational risk.",
      "CloudBridge standardizes delivery pipelines across Azure DevOps, GitHub Actions, Jenkins and SonarQube so every change goes through repeatable compilation, automated testing, security scanning and predictable environment promotion with clear rollback paths.",
    ],
    whenToEngage: [
      "Production deployments still rely on manual file copies, ad-hoc scripts or weekend maintenance windows.",
      "Long-lived feature branches cause painful merge conflicts and unpredictable release schedules.",
      "Teams lack automated code-quality thresholds, dependency scanning or audit-ready deployment approvals.",
      "Rollbacks require complex manual intervention when an unexpected production issue occurs.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Delivery Stream & Bottleneck Audit",
        description:
          "Map how code moves from local commit to production today, identifying manual approvals, flaky steps and environment drift.",
      },
      {
        phase: "02",
        title: "Pipeline-as-Code & Quality Gates",
        description:
          "Codify standardized CI/CD workflows with automated unit/API tests, SonarQube thresholds and artifact versioning.",
      },
      {
        phase: "03",
        title: "Safe Release & Rollback Automation",
        description:
          "Implement staged environment promotions, approval controls, deployment verification checks and one-step rollback procedures.",
      },
    ],
    qualityAndSecurity: [
      "Secrets injected securely at runtime from Azure Key Vault or enterprise vaults—never stored in pipeline YAML or repositories.",
      "SonarQube static quality gates enforcing maintainability, bug and vulnerability checks before merge.",
      "Traceable build artifacts and environment promotion logs supporting internal change-management audits.",
    ],
    deliverablesAndHandover: [
      "Reusable CI/CD pipeline templates across Azure DevOps, GitHub Actions or Jenkins",
      "Documented branching, versioning and release-promotion policy",
      "Integrated SonarQube quality gates and automated rollback workflows",
      "Pipeline operations runbook and hands-on developer walkthroughs",
    ],
    relatedServiceIds: ["quality-engineering", "cloud-migration", "security-identity"],
  },
  "security-identity": {
    capabilities: [
      "OWASP Web and API Top 10 vulnerability assessment and code remediation",
      "Modern authentication and authorization with OAuth2 and OpenID Connect (OIDC)",
      "Enterprise SSO and MFA integration using Microsoft Entra ID",
      "Centralized secrets governance with Azure Key Vault and CyberArk",
    ],
    startingPoint: "API Security & Quality Review",
    startingDuration: "2 weeks",
    startingSummary:
      "A focused OWASP Top 10 review, prioritized vulnerability findings report and actionable remediation plan.",
    contactNeed: "other",
    executiveBrief: [
      "Legacy enterprise applications frequently accumulate custom authentication logic, hardcoded service credentials and inconsistent session controls over years of incremental updates. Addressing penetration test findings quickly without breaking business workflows requires engineers who understand both security standards and application internals.",
      "CloudBridge embeds security-by-design directly into your architecture and codebase. We replace custom login mechanisms with standards-based OAuth2/OIDC and Microsoft Entra ID SSO/MFA, move sensitive credentials into Key Vault or CyberArk, and remediate OWASP Top 10 vulnerabilities cleanly.",
    ],
    whenToEngage: [
      "Applications still rely on legacy forms authentication, shared service accounts or plain configuration-file secrets.",
      "Recent security reviews or vendor assessments identified OWASP Web or API vulnerabilities needing structured remediation.",
      "Multiple internal and external applications require unified enterprise Single Sign-On (SSO) and MFA via Microsoft Entra ID.",
      "Architecture teams need repeatable least-privilege identity patterns across microservices and API gateways.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Threat & Vulnerability Baseline",
        description:
          "Inspect authentication flows, authorization enforcement, secret storage and OWASP Top 10 exposure across web, API and integration tiers.",
      },
      {
        phase: "02",
        title: "Identity & Secret Remediation",
        description:
          "Integrate OAuth2/OIDC with Entra ID, migrate credentials to Key Vault or CyberArk and patch high-priority code vulnerabilities.",
      },
      {
        phase: "03",
        title: "Verification & Security Regression",
        description:
          "Validate auth boundaries with automated security tests, finalize threat-aware runbooks and brief engineering maintainers.",
      },
    ],
    qualityAndSecurity: [
      "Grounded directly in OWASP Top 10 (web, API and LLM) and OAuth2 / OIDC standards.",
      "Elimination of static secrets in source control and environment configs via managed identities and enterprise vaults.",
      "Role- and claim-based least-privilege enforcement verified across every exposed service endpoint.",
    ],
    deliverablesAndHandover: [
      "Prioritized OWASP findings report and completed code remediation commits",
      "Standardized OAuth2/OIDC and Microsoft Entra ID SSO/MFA integration patterns",
      "Key Vault or CyberArk secret-retrieval configuration and rotation guidelines",
      "Security architecture notes and developer verification checklists",
    ],
    relatedServiceIds: ["api-integration", "cloud-migration", "ai-engineering"],
  },
  "managed-services": {
    capabilities: [
      "Proactive application health monitoring, triage and incident resolution",
      "Planned framework, dependency and security patch upgrades",
      "Measured backlog enhancements delivered by engineers who know the architecture",
      "Continuity of documentation, runbooks and internal team mentoring",
    ],
    startingPoint: "Post-go-live support planning",
    startingDuration: "Ongoing retainer",
    startingSummary:
      "A structured operational handover review defining SLAs, monitoring thresholds, upgrade cadence and escalation workflows.",
    contactNeed: "other",
    executiveBrief: [
      "Modernization does not end on launch day. Mid-sized organizations often complete a major release only to find internal teams stretched thin across day-to-day support tickets, dependency security patches and ongoing business feature requests.",
      "CloudBridge's Managed Services & Support retainers provide predictable post-go-live continuity from senior engineers who understand production architecture. We monitor application health, execute regular security and framework upgrades, deliver incremental enhancements and keep documentation current.",
    ],
    whenToEngage: [
      "Internal engineers spend too much time fighting production incidents instead of building strategic roadmap capabilities.",
      "Critical Spring Boot, .NET, Angular or cloud services need reliable patch management and dependency upgrades.",
      "Following a major modernization go-live, your organization wants structured hypercare and ongoing operational coverage.",
      "You want responsive senior support without the overhead of recruiting a dedicated full-time platform team.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Operational Onboarding & Observability",
        description:
          "Audit logging, health probes, alerting routes and runbooks so issues are detected early and triaged consistently.",
      },
      {
        phase: "02",
        title: "Stabilization & Patch Cadence",
        description:
          "Establish predictable maintenance windows for dependency updates, vulnerability patches and performance tuning.",
      },
      {
        phase: "03",
        title: "Continuous Enhancements & Handover",
        description:
          "Deliver agreed monthly improvements while maintaining transparent status reporting and clean knowledge sharing with your staff.",
      },
    ],
    qualityAndSecurity: [
      "Every patch and enhancement runs through automated CI/CD regression suites and security scans before deployment.",
      "Updated operational runbooks and root-cause summaries provided after any incident investigation.",
      "Transparent weekly reporting on open items, uptime trends and planned maintenance.",
    ],
    deliverablesAndHandover: [
      "Configured observability dashboards, alert thresholds and escalation matrix",
      "Regular dependency, runtime and security patch releases",
      "Monthly operational status and backlog delivery summaries",
      "Continuously updated system runbooks and team transition notes",
    ],
    relatedServiceIds: ["devops-cicd", "security-identity", "cloud-migration"],
  },
  "ai-training": {
    capabilities: [
      "Role-specific tracks for developers, QA engineers, architects, security teams and leaders",
      "Instructor-led corporate workshops and multi-day bootcamps, on-site or virtual",
      "Hands-on labs mirroring real Java, .NET, Angular, RAG and MCP client workflows",
      "Applied AI security governance grounded in OWASP LLM Top 10 and NIST AI RMF",
    ],
    startingPoint: "AI training needs and role assessment",
    startingDuration: "1–5 days",
    startingSummary:
      "A tailored curriculum plan aligned to your team roles, approved AI tools, codebase stack and governance requirements.",
    contactNeed: "training",
    executiveBrief: [
      "Licensing AI coding assistants or opening chat interfaces without structured training produces inconsistent code quality, frustration and avoidable security risks. Generic slide-deck webinars rarely change how developers, SDETs or architects actually work on enterprise codebases.",
      "CloudBridge delivers instructor-led corporate workshops and multi-day bootcamps tailored to your technology stack and regulated context. Every lab mirrors real client engineering—covering GitHub Copilot workflows, production RAG and MCP servers, AI-assisted test automation, and OWASP/NIST governance guardrails.",
    ],
    whenToEngage: [
      "Engineering or QA teams have access to GitHub Copilot or enterprise LLMs but adoption and quality remain uneven.",
      "Senior developers and architects need hands-on experience building, evaluating and securing RAG and MCP solutions.",
      "Security, risk and architecture stakeholders need shared fluency in LLM threat models and NIST AI RMF controls.",
      "IT leadership wants a practical adoption roadmap grounded in real engineering trade-offs rather than hype.",
    ],
    deliveryApproach: [
      {
        phase: "01",
        title: "Role & Stack Alignment",
        description:
          "Map participant roles (developers, QA, architects, security, leadership) and tailor lab exercises to your approved tools and Java/.NET/Angular estate.",
      },
      {
        phase: "02",
        title: "Hands-On Labs & Workshops",
        description:
          "Run interactive corporate workshops (half-day to 5-day capstone bootcamps) on-site or live virtual with practical build and review exercises.",
      },
      {
        phase: "03",
        title: "Playbooks & Train-the-Trainer",
        description:
          "Equip teams with prompt patterns, security review checklists and optional train-the-trainer materials so capability scales internally.",
      },
    ],
    qualityAndSecurity: [
      "Every curriculum embeds OWASP Top 10 for LLM Applications, data-protection habits and NIST AI Risk Management Framework principles.",
      "Practical emphasis on code verification, human review responsibility and avoiding secret or PII leakage in prompts.",
      "Small cohort caps (12–20 participants depending on program) to ensure direct instructor guidance during labs.",
    ],
    deliverablesAndHandover: [
      "Customized workshop slides, lab repositories and reference architectures",
      "Role-specific prompt engineering and AI code-review checklists",
      "Security and governance quick-reference guide for daily delivery",
      "Post-training capability recommendations and optional train-the-trainer kit",
    ],
    relatedServiceIds: ["ai-engineering", "quality-engineering", "security-identity"],
  },
};

export const services: Service[] = siteContent.services.map((service) => {
  const details = serviceDetailsById[service.id];
  return {
    id: service.id,
    name: service.name,
    summary: service.summary,
    stack: "stack" in service && Array.isArray(service.stack) ? service.stack : [],
    capabilities: details?.capabilities ?? [],
    startingPoint: details?.startingPoint ?? "Modernization Assessment",
    startingDuration: details?.startingDuration ?? "2–3 weeks",
    startingSummary: details?.startingSummary ?? "",
    contactNeed: details?.contactNeed ?? "other",
    executiveBrief: details?.executiveBrief ?? [],
    whenToEngage: details?.whenToEngage ?? [],
    deliveryApproach: details?.deliveryApproach ?? [],
    qualityAndSecurity: details?.qualityAndSecurity ?? [],
    deliverablesAndHandover: details?.deliverablesAndHandover ?? [],
    relatedServiceIds: details?.relatedServiceIds ?? [],
  };
});

export const serviceNamesById = new Map(
  services.map((service) => [service.id, service.name] as const)
);

export function getServiceById(serviceId: string) {
  return services.find((service) => service.id === serviceId);
}
