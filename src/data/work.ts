// Selected work: source of truth for the homepage cards and the /work/:slug case studies.
// All of it predates Precision Frontend, so each project states where it was delivered and
// Kyle's role. Case study copy is adapted from the kylelangford.com write-ups and keeps
// their voice: "I" for Kyle's own work, "we" for the delivering team (Brunello, or Raskyl
// with a design partner). Plain, specific sentences; don't add facts beyond the write-ups.

export interface WorkStat {
  value: number
  label: string
  prefix?: string
  suffix?: string
  decimals?: number
  from?: number
}

export interface WorkImage {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
}

export interface WorkSection {
  heading: string
  paragraphs: string[]
  list?: string[]
  image?: WorkImage
}

// How a project supports the two core offerings, in one plain sentence each.
export interface WorkRelevance {
  modernization: string
  agency: string
}

export interface WorkProject {
  slug: string
  title: string
  client: string
  deliveredAt: string
  role: string
  tech: string
  description: string
  challenge?: string
  solution?: string
  result?: string
  stats?: WorkStat[]
  features: string[]
  quote?: { text: string; attribution: string }
  metaDescription: string
  heroImage: WorkImage
  sections: WorkSection[]
  relevance: WorkRelevance
}

const img = (slug: string, file: string, width: number, height: number, alt: string, caption?: string): WorkImage => ({
  src: `/images/work/${slug}/${file}`,
  width,
  height,
  alt,
  caption
})

export const projects: WorkProject[] = [
  {
    slug: 'demand-response-calculator',
    title: 'Demand Response Earnings Calculator',
    client: 'Energy company',
    deliveredAt: 'Delivered at Brunello, Inc.',
    role: 'UX Development & Data Architecture',
    tech: 'Vue, Python, Adobe AEM',
    description: 'A savings calculator that helps commercial customers estimate their earnings from demand response programs across the US and Canada.',
    challenge: 'About 400,000 ZIP and postal code records stored as individual AEM Content Fragments.',
    solution: 'A Python pipeline that consolidates the records into roughly 130 JSON shards, loaded on demand and packaged for AEM.',
    result: 'The deployment package went from several gigabytes to roughly 1.5 MB.',
    stats: [
      { value: 400000, label: 'Location records' },
      { prefix: '~', value: 130, label: 'JSON shards' },
      { prefix: '~', value: 1.5, decimals: 1, suffix: ' MB', label: 'Deploy package, from several GB' }
    ],
    features: ['Multi-step form with validation', 'Location-based program matching', 'Python data pipeline', 'Enterprise CMS integration'],
    metaDescription: 'Case study: a Vue savings calculator on Adobe AEM, with 400,000 location records consolidated into about 130 JSON shards and the deployment package cut from several gigabytes to roughly 1.5 MB.',
    heroImage: img('demand-response-calculator', 'calculator.webp', 1600, 944, 'Demand Response Earnings Calculator: ZIP code, industry, and load curtailment steps'),
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'A North American energy company wanted a calculator that shows commercial, institutional, and industrial customers what they could earn from its demand response programs.',
          'The calculator had to match users with available programs by ZIP or postal code, account for their industry and estimated curtailable load, and present projected earnings in dollars per kilowatt-year.',
          'The form was the easy part. Behind it sat roughly 400,000 ZIP and postal code records, each mapped to one or more programs and stored as individual Adobe Experience Manager Content Fragments. An update was supposed to take a few hours, and it often didn’t finish cleanly.'
        ]
      },
      {
        heading: 'The form',
        paragraphs: [
          'We rebuilt the calculator as a short, responsive, multi-step form.',
          'Users enter a ZIP or postal code to see which programs are available, then pick their industry, which fills in a typical curtailable load, or type their own number. The frontend is Vue: it keeps track of the steps, validates as you go, and loads location data only when it’s needed.'
        ]
      },
      {
        heading: 'Splitting up the data',
        paragraphs: [
          'We replaced the 400,000 Content Fragments with roughly 130 JSON files, split by the first characters of the ZIP or postal code.',
          'When someone enters a location, the calculator fetches the one file that covers it. The files live in the AEM Digital Asset Manager, and the deployment package went from several gigabytes to about 1.5 MB.'
        ]
      },
      {
        heading: 'Updating the data',
        paragraphs: [
          'A Python script takes the source data, checks it, writes the JSON files, and packages them as an AEM CRX package ready to install.',
          'Updating program data is now a script run instead of hours of Content Fragment edits. And because the data is separate from the form, either one can change without touching the other.'
        ]
      },
      {
        heading: 'The result',
        paragraphs: [
          'The calculator covers regional demand response programs across the US and Canada. For prospects it’s the first look at what those programs are worth to them, and the internal team can keep the numbers current without help.'
        ]
      }
    ],
    relevance: {
      modernization: 'Older platforms often store data in a way that made sense once and now slows every release. This fixed that inside AEM, without replacing the platform.',
      agency: 'Delivered inside an agency and handed off so the client’s own team runs the data updates.'
    }
  },
  {
    slug: 'linkwell-health',
    title: 'Healthcare Microsite & Theming Platform',
    client: 'Linkwell Health',
    deliveredAt: 'Delivered at Brunello, Inc.',
    role: 'Theme Architecture & UX Development',
    tech: 'Drupal, React',
    description: 'A shared Drupal theming layer that runs approximately 10–20 healthcare microsites from a common foundation, with React components for custom projects and integrations with APIs and structured feeds.',
    stats: [
      { prefix: '10–', from: 10, value: 20, label: 'Microsites on one theme' }
    ],
    features: ['Shared theming layer', 'Multi-site architecture', 'React components', 'API and feed integrations'],
    quote: {
      text: 'Kyle was a thoughtful and reliable partner who understood both the technical and operational constraints of enterprise delivery.',
      attribution: 'Jed H., Engineering Director'
    },
    metaDescription: 'Case study: a shared Drupal theming architecture running approximately 10–20 white-label healthcare microsites from one platform, with centralized content delivered through APIs and feeds.',
    heroImage: img('linkwell-health', 'architecture.webp', 1352, 826, 'Diagram: a single code base and centralized database distributing content to web, mobile, email, and print'),
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'Linkwell Health builds member-facing websites and content for health plans: onboarding, benefits, preventive care.',
          'Its central content platform holds health articles, recipes, and benefits information, and feeds a network of branded microsites. Each microsite belongs to a different health plan and has to look like it, but they all run on the same platform. Building each one separately would have meant maintaining the same code ten or twenty times over.'
        ]
      },
      {
        heading: 'A shared theming architecture',
        paragraphs: [
          'Brunello built the shared Drupal theming layer behind approximately 10–20 of these microsites. Each site sets its own colors, fonts, logo, navigation, and layouts; underneath, they share the same templates and components.',
          'A fix or a new feature goes out to every site at once, and each health plan still looks like itself. New sites start from a list of settings, not a copy of someone else’s theme.'
        ],
        list: [
          'Client-specific colors, typography, logos, and visual styles',
          'Reusable page templates and content components',
          'Configurable navigation and page layouts',
          'Centralized content delivered through APIs and feeds',
          'Shared responsive and accessibility behavior',
          'Custom extensions for specialized client requirements'
        ]
      },
      {
        heading: 'Spinning up sites, sharing content',
        paragraphs: [
          'Scripts handle most of the setup for a new microsite, including theme settings and site structure, so a small team can look after the whole network.',
          'Content comes from the central Drupal platform through APIs and feeds. Editors write an article once and choose which sites get it. When a health plan needed more than the standard templates, we built a custom Drupal theme with React components, still pulling from the same content.'
        ]
      },
      {
        heading: 'Tools for content operations',
        paragraphs: [
          'Brunello also designed and built the admin side used by Linkwell’s editorial team: planning, content lineups, project tracking, approvals, and reporting.'
        ],
        image: img('linkwell-health', 'lineups.webp', 1600, 896, 'Content lineup admin screen listing article ideas with their status', 'Editorial lineups in the platform’s admin tools.')
      },
      {
        heading: 'The result',
        paragraphs: [
          'A new health plan microsite is now mostly configuration rather than a new build. Content is written once and sent where it’s needed, and every site keeps its own branding on shared code.'
        ],
        image: img('linkwell-health', 'projects.webp', 1500, 838, 'Project admin screen showing status, description, and a milestone timeline', 'Project tracking, in the same admin.')
      }
    ],
    relevance: {
      modernization: 'One Drupal theme behind 10–20 sites is the kind of foundation a modernization should leave behind: change it once, and every site gets it.',
      agency: 'Delivered at an agency, working with Linkwell’s own engineering team. The quote above is from their engineering director.'
    }
  },
  {
    slug: 'princeton-alumni-weekly',
    title: 'Alumni Magazine Redesign',
    client: 'Princeton Alumni Weekly',
    deliveredAt: 'Delivered at Brunello, Inc.',
    role: 'UX Lead',
    tech: 'Drupal, component system',
    description: 'A responsive redesign planned as a component system from the start, then built in Drupal.',
    result: '41 pages built from approximately 30 core components and about 100 documented variations.',
    stats: [
      { value: 41, label: 'Pages' },
      { prefix: '~', value: 30, label: 'Core components' },
      { prefix: '~', value: 100, label: 'Documented variations' }
    ],
    features: ['Wireframing', 'Responsive design', 'Documented component system', 'Drupal build'],
    metaDescription: 'Case study: a responsive redesign for Princeton Alumni Weekly, planned as a component system with an HTML prototype of 41 pages, about 30 core components, and 100 documented variations, then built in Drupal.',
    heroImage: img('princeton-alumni-weekly', 'articles.webp', 1600, 944, 'Princeton Alumni Weekly redesign showing the On the Campus section on a laptop'),
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'Princeton Alumni Weekly wanted a website that felt like the magazine. The old site didn’t look like the print edition, and its layouts couldn’t handle the mix of stories that changes from issue to issue.',
          'The publishing model was unusual, too. The current issue is the website; older stories move to the archive. One month has several big features, the next is mostly departments and short pieces, and both have to look right.',
          'It also showed a problem with how we handled responsive design. Static mockups of every page at three screen sizes took a lot of time and still didn’t show what happens in between.'
        ]
      },
      {
        heading: 'Content before layout',
        paragraphs: [
          'We started with the site map and navigation, then content-priority wireframes: what matters most on each page, before deciding where anything goes.',
          'A content inventory listed every block on the site. Grouping similar blocks showed which patterns the site actually needed.'
        ],
        image: img('princeton-alumni-weekly', 'content-priority.webp', 1600, 1036, 'Content priority wireframes for section pages, with blocks color-coded by type', 'Content priority wireframes for the section pages.')
      },
      {
        heading: 'Layouts for any number of stories',
        paragraphs: [
          'Feature lists mattered most. They had to look good with three articles or six, with or without strong images.',
          'I sketched variations for each story count and priority. Editors pick from a small set of options that all hold up, so nobody has to redesign the page every month.'
        ],
        image: img('princeton-alumni-weekly', 'list-blocks.webp', 1600, 1528, 'Sketches of list block variations for three to six articles', 'List block sketches for three to six stories.')
      },
      {
        heading: 'The HTML prototype',
        paragraphs: [
          'We only made full mockups for layouts that needed real visual decisions. Everything else was designed in the browser from reusable HTML components, so the client reviewed working pages at every width instead of three static snapshots.',
          'The finished prototype had 41 pages built from approximately 30 core components and about 100 documented variations. It wasn’t thrown away after sign-off: the components and styles went straight into the Drupal theme.'
        ],
        list: [
          'Showed how each layout behaves across screen sizes',
          'Let us test with real stories, not placeholder text',
          'Made the shared patterns easy for the client to see',
          'Caught edge cases before any Drupal work started',
          'Became the frontend code for the final build'
        ],
        image: img('princeton-alumni-weekly', 'tablet.webp', 800, 1022, 'Tablet layout of the Features and On the Campus sections', 'Flexible article lists at tablet width.')
      },
      {
        heading: 'The result',
        paragraphs: [
          'The site reads like the magazine now, and a light issue looks as considered as a heavy one.',
          'It changed how we worked on later projects, too: fewer static comps, more design in the browser, and prototype code that ships.'
        ]
      }
    ],
    relevance: {
      modernization: 'Planning the component system before the CMS build is how a redesign avoids turning into a pile of one-off templates. The prototype code went straight into Drupal.',
      agency: 'As UX lead at an agency, I moved client reviews onto working pages instead of static comps, and the prototype went straight to the Drupal build.'
    }
  },
  {
    slug: 'drizly',
    title: 'Component-Based Email Builder',
    client: 'Drizly',
    deliveredAt: 'Freelance, via Raskyl, LLC, with a design partner',
    role: 'Application Design & Development',
    tech: 'AngularJS',
    description: 'A custom application that lets the marketing team assemble email campaigns from pre-approved components, without developer involvement.',
    challenge: 'Producing high-volume campaigns took developer time on every send.',
    solution: 'The visual system translated into reusable, production-ready email components inside a custom builder.',
    result: 'Marketing builds campaigns from roughly a dozen reusable templates and components.',
    stats: [
      { prefix: '~', value: 12, label: 'Reusable templates and components' }
    ],
    features: ['Drag-and-drop components', 'Real-time preview', 'Production-ready HTML export', 'Litmus testing integration'],
    metaDescription: 'Case study: a custom AngularJS email builder for Drizly that lets marketing assemble campaigns from roughly a dozen tested, reusable components, with live preview, HTML export, and Litmus testing.',
    heroImage: img('drizly', 'email-spread.webp', 1200, 764, 'A spread of Drizly promotional and editorial email designs'),
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'Drizly, the alcohol delivery app, sent a lot of email: recurring promotions, seasonal campaigns, a monthly editorial calendar. My design partner and I were already designing and coding much of it.',
          'Most of those emails reused the same handful of layouts, but each one still went through design, coding, testing, and deployment. Routine sends cost real money and waited on us.'
        ]
      },
      {
        heading: 'Defining the system',
        paragraphs: [
          'We went through past campaigns and pulled out the layouts that kept coming back: promo features, product grids, editorial sections, calls to action, headers and footers. That became roughly a dozen templates and components.',
          'Emails still needed to look different from week to week, so the components leave room for that. My partner owned the visual system; I turned it into email code.'
        ]
      },
      {
        heading: 'Reliable email components',
        paragraphs: [
          'HTML email has to work in Outlook, Gmail, phones, and older clients that ignore half of modern CSS. Each component was coded and tested once, up front, so markup, spacing, and type stay the same in every email built from it.'
        ]
      },
      {
        heading: 'The builder',
        paragraphs: [
          'I designed and built an AngularJS app where the marketing team assembles emails from those components: drag them into place, fill in the copy, preview, and export. Nobody touches HTML.'
        ],
        list: [
          'Drag-and-drop component arrangement',
          'Visual content editing',
          'Real-time campaign previews',
          'Reusable templates and content patterns',
          'Production-ready HTML export',
          'Litmus testing and deployment through the email platform'
        ],
        image: img('drizly', 'builder.webp', 1200, 1062, 'Email builder interface with project list, live email preview, and block editor fields', 'Project list, live preview, and block editor.')
      },
      {
        heading: 'The result',
        paragraphs: [
          'Marketing builds routine emails on its own now. Our time went to new components and the campaigns that actually needed custom work, instead of rebuilding the same layouts over and over.'
        ],
        image: img('drizly', 'builder-device.webp', 1200, 708, 'Email builder on a laptop, showing the block list beside the email preview')
      }
    ],
    relevance: {
      modernization: 'The same idea as a CMS component library: build and test the pieces once, then let the people who publish put them together.',
      agency: 'A designer and a developer working as one team: the designer’s visual system, my engineering, and a tool the client runs without either of us. Agency partnerships work the same way.'
    }
  }
]

export const projectBySlug = (slug: string) => projects.find(p => p.slug === slug)

export const workPath = (slug: string) => `/work/${slug}`
