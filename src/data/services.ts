// Service pages. One entry per /services/:slug route. Content rules (see CLAUDE.md):
// practice-centered voice (no "I"/"we"), no invented clients, metrics, or pricing.
// `work` entries must match the Selected Work facts on the homepage.

export type ServiceTier = 'core' | 'entry' | 'supporting'

export interface ServiceItem {
  title: string
  description: string
}

export interface ServiceWork {
  client: string
  title: string
  credit: string
  note: string
}

export interface Service {
  slug: string
  tier: ServiceTier
  title: string
  shortTitle: string
  metaTitle: string
  metaDescription: string
  subtitle: string
  problem: string
  whyItMatters: string
  signs?: string[]
  scope: ServiceItem[]
  process?: ServiceItem[]
  showPlatforms?: boolean
  work?: ServiceWork[]
  related: string[]
}

// Service pages are built but hidden: routes stay live for preview (noindex), with no links
// from the homepage or footer and no sitemap/llms.txt entries. Flip to true to publish.
export const servicePagesPublished = false

export const platforms = ['Drupal 11/12', 'PHP / Symfony', 'WordPress / Gutenberg / ACF', 'Adobe AEM', 'Shopify / Liquid']

export const tierLabels: Record<ServiceTier, string> = {
  core: 'Core service',
  entry: 'Start here',
  supporting: 'Service'
}

const work = {
  demandResponse: {
    client: 'Energy company',
    title: 'Demand Response Earnings Calculator',
    credit: 'Delivered at Brunello, Inc. · UX Development & Data Architecture',
    note: 'About 400,000 location records consolidated into roughly 130 JSON shards loaded on demand, taking the AEM deployment package from several gigabytes to roughly 1.5 MB.'
  },
  linkwell: {
    client: 'Linkwell Health',
    title: 'Healthcare Microsite & Theming Platform',
    credit: 'Delivered at Brunello, Inc. · Theme Architecture & UX Development',
    note: 'A shared Drupal theming layer running approximately 10–20 healthcare microsites, with React components and integrations with APIs and structured feeds.'
  },
  princeton: {
    client: 'Princeton Alumni Weekly',
    title: 'Alumni Magazine Redesign',
    credit: 'Delivered at Brunello, Inc. · UX Lead',
    note: 'Planned as a component system from the start: 41 pages built from approximately 30 core components and about 100 documented variations, then built in Drupal.'
  },
  drizly: {
    client: 'Drizly',
    title: 'Component-Based Email Builder',
    credit: 'Freelance, via Raskyl, LLC, with a design partner · Application Design & Development',
    note: 'A custom builder that lets marketing assemble campaigns from roughly a dozen reusable components, with real-time preview, production-ready HTML export, and Litmus testing.'
  }
} satisfies Record<string, ServiceWork>

export const services: Service[] = [
  {
    slug: 'cms-modernization',
    tier: 'core',
    title: 'Enterprise CMS Modernization',
    shortTitle: 'CMS Modernization',
    metaTitle: 'Enterprise CMS Modernization – Drupal, WordPress, AEM',
    metaDescription: 'Upgrades, rebuilds, and migrations for enterprise CMS platforms that have outgrown their original build. Drupal 11/12, WordPress, Adobe AEM, and Shopify, delivered by a senior frontend architect.',
    subtitle: 'For platforms that have outgrown their original build: upgraded, rebuilt, or migrated onto foundations that stay fast, accessible, and maintainable for years.',
    problem: 'Most enterprise CMS platforms were built for the organization as it was five or ten years ago. Since then, content has multiplied, editors have worked around the system instead of with it, and every change takes longer than it should. The platform still runs, but it has become the slowest part of the business to change.',
    whyItMatters: 'A modernization done well pays back in every release that follows: editors publish without filing tickets, pages load faster, accessibility holds up, and the next developer can work in the codebase on day one. Done in phases, it happens without a risky big-bang relaunch.',
    signs: [
      'Simple content changes need a developer',
      'The platform is on an end-of-life version',
      'Every page template is a one-off',
      'Performance and accessibility keep slipping',
      'Nobody wants to touch the theme layer',
      'A redesign is planned on top of a fragile build'
    ],
    scope: [
      { title: 'Platform assessment', description: 'A review of architecture, content model, codebase, hosting, and editorial workflow, ending in a phased plan with clear priorities.' },
      { title: 'Architecture and content model', description: 'Content types, taxonomies, and page-building patterns designed around how the organization actually publishes.' },
      { title: 'Experience design and component systems', description: 'A documented library of components and variations, so new pages are assembled rather than custom-built.' },
      { title: 'Upgrades and migrations', description: 'Moves to Drupal 11/12 and other current platforms, including content migration from end-of-life versions.' },
      { title: 'Performance and accessibility', description: 'Core Web Vitals and WCAG built into the components, not patched in after launch.' },
      { title: 'Multi-site and headless options', description: 'Shared foundations for multi-site and white-label portfolios, and headless or composable approaches where they genuinely fit.' }
    ],
    process: [
      { title: 'Assess', description: 'Understand the platform, the content, the team, and the constraints before anything is proposed.' },
      { title: 'Plan in phases', description: 'Sequence the work so value ships early and risk stays contained.' },
      { title: 'Build the system', description: 'Architecture and components first, then templates and content on top.' },
      { title: 'Migrate and launch', description: 'Content moved, redirects mapped, and a launch the team can run without outside help.' }
    ],
    showPlatforms: true,
    work: [work.linkwell, work.princeton, work.demandResponse],
    related: ['platform-assessment', 'drupal-migration', 'accessibility-performance']
  },
  {
    slug: 'agency-partnerships',
    tier: 'core',
    title: 'Agency Development Partnerships',
    shortTitle: 'Agency Partnerships',
    metaTitle: 'White-Label CMS Development for Agencies',
    metaDescription: 'Senior Drupal, WordPress, AEM, and Shopify engineering for creative and digital agencies. White-label or alongside your team, scoped per project or ongoing.',
    subtitle: 'Senior CMS and frontend engineering for creative and digital agencies, delivered under your brand or alongside your team, scoped per project or ongoing.',
    problem: 'Agencies win work that needs more senior engineering than the bench has available. Hiring for a single project is slow and expensive; handing it to an unknown offshore team puts the client relationship at risk. The design is strong, but the build has to match it.',
    whyItMatters: 'A senior partner who already works the way agencies work, with shared timelines, client reviews, and clean handoffs, lets you take on larger CMS projects without growing headcount, and protects the quality your clients are paying for.',
    signs: [
      'A CMS project is bigger than the current team',
      'Technical scoping keeps slipping or coming in wrong',
      'Design fidelity gets lost in development',
      'A project is in trouble and needs stabilizing',
      'Clients ask for Drupal or AEM and the bench is WordPress',
      'Handoffs leave code nobody can maintain'
    ],
    scope: [
      { title: 'White-label delivery', description: 'Work delivered under the agency brand, inside agency tools and channels, with no direct client contact unless you want it.' },
      { title: 'Technical scoping and estimates', description: 'Architecture recommendations and realistic estimates during the pitch, so the proposal holds up after the contract is signed.' },
      { title: 'Complex builds and integrations', description: 'The parts of a project that need senior judgment: content architecture, custom modules, integrations, and component systems.' },
      { title: 'Design-to-code fidelity', description: 'Designs implemented as specified, with the experience design intact, including motion, states, and responsive behavior.' },
      { title: 'Rescue and stabilization', description: 'Troubled builds assessed, triaged, and brought back on track, with a plain-language read on what went wrong.' },
      { title: 'Handoff-ready code', description: 'Documented decisions and code the agency team, or the client, can maintain after launch.' }
    ],
    process: [
      { title: 'Scope together', description: 'Review the brief and designs, flag risks early, and agree on what gets built and when.' },
      { title: 'Work inside your process', description: 'Your project management, your review cycles, your client-facing timeline.' },
      { title: 'Deliver in increments', description: 'Working builds early and often, so reviews happen on real pages.' },
      { title: 'Hand off cleanly', description: 'Documentation and walkthroughs so the work outlasts the engagement.' }
    ],
    showPlatforms: true,
    work: [work.linkwell, work.princeton, work.demandResponse],
    related: ['cms-modernization', 'integrations', 'maintenance']
  },
  {
    slug: 'drupal-migration',
    tier: 'entry',
    title: 'Drupal 7 & End-of-Life Migrations',
    shortTitle: 'Drupal Migrations',
    metaTitle: 'Drupal 7 to Drupal 11 Migration',
    metaDescription: 'Migrations from Drupal 7 and other end-of-life Drupal versions to Drupal 11/12: content, configuration, theme, and integrations, planned in phases by a senior Drupal engineer.',
    subtitle: 'Moving from Drupal 7, or an aging Drupal 8, 9, or 10 build, onto Drupal 11/12 without losing content, search rankings, or the team’s confidence.',
    problem: 'Drupal 7 reached end of life in January 2025, and Drupal 8 and 9 were already past theirs. Sites still on those versions run without community security releases, on PHP versions that are falling out of support, with contributed modules that no longer receive fixes. Many organizations know they need to move but are unsure how big the job really is.',
    whyItMatters: 'A Drupal 7 to 11 move is a rebuild, not an upgrade, which makes it the right moment to fix the content model, the theme, and the editorial experience at the same time. Planned well, the migration becomes a modernization rather than a like-for-like copy of old problems.',
    signs: [
      'The site still runs Drupal 7, 8, or 9',
      'Hosting is warning about PHP version support',
      'Key contributed modules are abandoned',
      'Security reviews flag the platform version',
      'Custom modules nobody fully understands',
      'A previous migration attempt stalled'
    ],
    scope: [
      { title: 'Migration assessment', description: 'Inventory of content types, fields, modules, custom code, and integrations, with a realistic plan and sequence.' },
      { title: 'Content model cleanup', description: 'Consolidate redundant content types and fields before migrating, rather than carrying them forward.' },
      { title: 'Content and media migration', description: 'Scripted, repeatable migrations with validation, so content can be re-run up to launch day.' },
      { title: 'New theme and components', description: 'A component-based theme in place of the legacy one, built for accessibility and performance.' },
      { title: 'Module and integration replacement', description: 'Current equivalents for contributed modules, and custom code rewritten for modern Drupal and Symfony.' },
      { title: 'Redirects and launch', description: 'URL mapping and redirects to protect search rankings, plus a launch plan with rollback.' }
    ],
    process: [
      { title: 'Audit', description: 'Map what exists and what is actually used.' },
      { title: 'Plan', description: 'Decide what to migrate, rebuild, or retire.' },
      { title: 'Build and migrate', description: 'New platform built while migrations are rehearsed repeatedly.' },
      { title: 'Launch', description: 'Final content sync, redirects, and monitoring after go-live.' }
    ],
    showPlatforms: false,
    work: [work.linkwell, work.princeton],
    related: ['platform-assessment', 'cms-modernization', 'maintenance']
  },
  {
    slug: 'platform-assessment',
    tier: 'entry',
    title: 'Platform Assessment',
    shortTitle: 'Platform Assessment',
    metaTitle: 'CMS Platform Assessment & Modernization Plan',
    metaDescription: 'A short, fixed-scope review of your CMS platform: what is working, what is at risk, and a phased modernization plan you can act on with or without outside help.',
    subtitle: 'A short, fixed-scope review of your current platform: what is working, what is at risk, and a phased plan you can act on with or without further help.',
    problem: 'Most teams know their platform has problems but can’t say which ones matter most, what they will cost to fix, or what order to fix them in. Without that, budgets get requested on instinct and redesigns get planned on top of foundations nobody has inspected.',
    whyItMatters: 'An assessment turns a vague sense that the site needs work into a prioritized, costed plan. It is the lowest-risk way to start: a defined scope, a concrete deliverable, and no commitment beyond it.',
    signs: [
      'A rebuild or redesign is being budgeted',
      'The platform version is near end of life',
      'Leadership is asking what the site needs',
      'An inherited codebase with little documentation',
      'Performance or accessibility complaints',
      'Uncertainty about build versus re-platform'
    ],
    scope: [
      { title: 'Architecture and codebase review', description: 'Platform version, custom code, contributed modules or plugins, and technical debt.' },
      { title: 'Content model and editorial workflow', description: 'How content is structured and how editors actually work, including where they fight the system.' },
      { title: 'Performance and accessibility check', description: 'Core Web Vitals and a WCAG review of key templates, with the most important issues called out.' },
      { title: 'Hosting, security, and integrations', description: 'Hosting setup, update status, and the integrations the platform depends on.' },
      { title: 'Phased modernization plan', description: 'Prioritized recommendations, sequenced into phases, with rough effort ranges for each.' },
      { title: 'Readout session', description: 'A walkthrough of findings with your team, so the plan is understood, not just delivered.' }
    ],
    process: [
      { title: 'Kickoff', description: 'Goals, constraints, and access to the platform.' },
      { title: 'Review', description: 'Hands-on review of the code, content, and infrastructure.' },
      { title: 'Findings', description: 'A written report with a phased plan.' },
      { title: 'Readout', description: 'Walk through the plan and next steps together.' }
    ],
    showPlatforms: true,
    related: ['cms-modernization', 'drupal-migration', 'accessibility-performance']
  },
  {
    slug: 'accessibility-performance',
    tier: 'supporting',
    title: 'Accessibility & Performance Remediation',
    shortTitle: 'Accessibility & Performance',
    metaTitle: 'Website Accessibility (WCAG) & Performance Remediation',
    metaDescription: 'WCAG accessibility and Core Web Vitals remediation for Drupal, WordPress, AEM, and Shopify sites: audits, prioritized fixes, and accessible components that stay fixed.',
    subtitle: 'WCAG and Core Web Vitals problems found, prioritized, and fixed at the component level, so they stay fixed after the next release.',
    problem: 'Accessibility and performance issues rarely come from a single bug. They come from components built without them in mind, then copied across hundreds of pages. Automated scanners surface long lists of errors, but not which ones matter, or how to fix them so they don’t come back.',
    whyItMatters: 'Accessibility requirements carry legal weight for public institutions and are increasingly expected everywhere else, and slow pages cost search visibility and conversions. Fixing issues in shared components rather than page by page is what makes the improvements last.',
    signs: [
      'An accessibility complaint or audit finding',
      'Poor Core Web Vitals in Search Console',
      'Forms or menus that fail with a keyboard',
      'Contrast and focus issues across templates',
      'Heavy pages from images, scripts, or embeds',
      'Fixes that regress with every release'
    ],
    scope: [
      { title: 'Accessibility audit', description: 'WCAG 2.2 AA review combining automated scans with manual keyboard and screen-reader testing of key templates.' },
      { title: 'Performance audit', description: 'Core Web Vitals (LCP, INP, CLS) measured on real templates, with the causes traced to code, assets, or hosting.' },
      { title: 'Prioritized remediation', description: 'Fixes ordered by user impact and risk, starting with the components used most.' },
      { title: 'Accessible components', description: 'Menus, modals, tabs, carousels, and forms rebuilt with native HTML first and ARIA where it is needed.' },
      { title: 'Asset and loading strategy', description: 'Images, fonts, and scripts optimized, and data loaded only when it is needed.' },
      { title: 'Guardrails', description: 'Checks and documentation so new content and features don’t reintroduce the same issues.' }
    ],
    showPlatforms: true,
    work: [work.demandResponse, work.princeton],
    related: ['platform-assessment', 'cms-modernization', 'maintenance']
  },
  {
    slug: 'calculators',
    tier: 'supporting',
    title: 'Interactive Calculators & Sales Tools',
    shortTitle: 'Calculators & Sales Tools',
    metaTitle: 'Interactive Calculators & Sales Tools for Websites',
    metaDescription: 'Custom savings calculators, estimators, configurators, and sales tools built into your CMS, backed by real data and designed to turn visitors into qualified leads.',
    subtitle: 'Savings calculators, estimators, configurators, and internal tools that turn complex offerings into answers a visitor can act on.',
    problem: 'Complex products and programs are hard to explain on a static page. Prospects want to know what something means for them, such as their savings, their price, or their eligibility, and a PDF or a contact form is a poor substitute for an answer.',
    whyItMatters: 'A well-built calculator answers the prospect’s real question in seconds, and the inputs it collects qualify the lead before sales ever picks up the phone. Built into the CMS, it stays on brand and the content team can maintain it.',
    signs: [
      'Sales spends calls doing the same math',
      'Pricing or savings depend on many variables',
      'Eligibility varies by location or customer type',
      'A spreadsheet tool lives on someone’s desktop',
      'Large reference datasets behind the answers',
      'Marketing needs tools without developer help'
    ],
    scope: [
      { title: 'Experience design', description: 'Multi-step flows that ask only what is needed, with clear inputs, validation, and results people trust.' },
      { title: 'Data architecture', description: 'Large reference datasets structured and packaged to load quickly, only when they are needed.' },
      { title: 'CMS integration', description: 'Built into Drupal, WordPress, or AEM, with content and settings editable by the marketing team.' },
      { title: 'Lead capture and handoff', description: 'Results connected to forms and CRM so qualified leads reach sales with context.' },
      { title: 'Internal tools', description: 'Builders, portals, and utilities that let teams do in minutes what used to need a developer.' },
      { title: 'Accessible and fast', description: 'Keyboard and screen-reader support, and performance that holds up on mobile.' }
    ],
    showPlatforms: false,
    work: [work.demandResponse, work.drizly],
    related: ['integrations', 'cms-modernization', 'accessibility-performance']
  },
  {
    slug: 'integrations',
    tier: 'supporting',
    title: 'Integrations',
    shortTitle: 'Integrations',
    metaTitle: 'CMS Integrations – APIs, CRM, Data Feeds, and Search',
    metaDescription: 'Integrations between your CMS and the systems around it: CRM and marketing platforms, third-party APIs, structured data feeds, search, single sign-on, and data pipelines.',
    subtitle: 'Connecting the CMS to the systems around it, including CRM, marketing platforms, APIs, data feeds, search, and sign-on, so content and data move without copy and paste.',
    problem: 'A website rarely stands alone. Leads need to reach the CRM, product or program data lives in other systems, and content has to appear in more than one place. When those connections are missing or brittle, people fill the gaps by hand, and data drifts out of sync.',
    whyItMatters: 'Reliable integrations remove manual work, keep data accurate across systems, and let the CMS act as the hub it was meant to be. Built with clear error handling and documentation, they keep working after the people who built them move on.',
    signs: [
      'Form leads are re-entered into the CRM',
      'Data is copied between systems by hand',
      'Third-party embeds slow pages down',
      'Feeds or imports break without warning',
      'Search doesn’t find what users need',
      'Separate logins for related systems'
    ],
    scope: [
      { title: 'CRM and marketing platforms', description: 'Forms, events, and lead data connected to CRM and marketing automation tools.' },
      { title: 'Third-party APIs', description: 'Integrations with partner and vendor APIs, with caching, rate limiting, and error handling.' },
      { title: 'Structured data feeds', description: 'Content and data imported from, or published to, structured feeds across multiple sites.' },
      { title: 'Data pipelines', description: 'Scripts that clean, transform, and package large datasets for the CMS and the frontend.' },
      { title: 'Search', description: 'Site search configured and tuned so results reflect how people actually look for things.' },
      { title: 'Single sign-on and identity', description: 'SSO and access control connected to existing identity providers.' }
    ],
    showPlatforms: true,
    work: [work.linkwell, work.demandResponse, work.drizly],
    related: ['calculators', 'cms-modernization', 'agency-partnerships']
  },
  {
    slug: 'maintenance',
    tier: 'supporting',
    title: 'Website Maintenance & Support',
    shortTitle: 'Maintenance & Support',
    metaTitle: 'Drupal, WordPress & AEM Website Maintenance and Support',
    metaDescription: 'Ongoing maintenance and support for Drupal, WordPress, Adobe AEM, and Shopify sites: security updates, monitoring, fixes, and steady improvements from a senior engineer.',
    subtitle: 'Security updates, fixes, and steady improvements for Drupal, WordPress, AEM, and Shopify sites, from the same senior engineer every time.',
    problem: 'After launch, sites drift. Core and module updates pile up, small bugs linger, and every request goes into a queue at an agency that has moved on to other clients. Teams without in-house developers end up choosing between risky DIY updates and expensive emergency fixes.',
    whyItMatters: 'Regular maintenance keeps the platform secure and the investment intact, and a steady backlog of small improvements keeps the site getting better instead of slowly decaying until the next rebuild.',
    signs: [
      'Core or plugin updates are months behind',
      'No one is watching uptime or errors',
      'Small fixes wait weeks for an agency',
      'The original developer is no longer available',
      'Editors have a growing list of annoyances',
      'Updates are avoided because they break things'
    ],
    scope: [
      { title: 'Security and core updates', description: 'Core, module, plugin, and dependency updates applied and tested on a regular schedule.' },
      { title: 'Monitoring', description: 'Uptime, errors, and performance watched, with issues caught before users report them.' },
      { title: 'Fixes and small enhancements', description: 'Bug fixes and improvements from a shared backlog, prioritized with your team.' },
      { title: 'Editor support', description: 'Help for content editors, and small changes that remove friction from their day.' },
      { title: 'Performance and accessibility upkeep', description: 'Periodic checks so improvements made at launch don’t erode over time.' },
      { title: 'Planning ahead', description: 'Advance notice of upcoming end-of-life versions and a plan for them.' }
    ],
    showPlatforms: true,
    related: ['accessibility-performance', 'drupal-migration', 'platform-assessment']
  }
]

export const serviceBySlug = (slug: string) => services.find(s => s.slug === slug)

export const servicePath = (slug: string) => `/services/${slug}`
