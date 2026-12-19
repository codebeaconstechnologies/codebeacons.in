import {
  Globe,
  Code2,
  Users,
  Megaphone,
  Cloud,
  Smartphone,
  PenTool,
  TestTube2,
  Compass,
  type LucideIcon,
} from 'lucide-react'

/**
 * The single, final list of services. Every place that lists services — the
 * home page cards, the services page, the navbar menu, the footer, the contact
 * form, and the sitewide structured data — reads from here, so they stay in sync.
 */
export interface Service {
  /** Stable id: used as the /services page anchor and the contact form value. */
  id: string
  title: string
  /** One-line description for the navbar menu. */
  menuDescription: string
  /** Two-sentence summary for the home page cards. */
  summary: string
  tags: string[]
  icon: LucideIcon
  /** Where links to this service go: a dedicated page or its /services section. */
  href: string
  detail: {
    tag: string
    heading: string
    description: string
    features: string[]
    imageUrl: string
    imageAlt: string
    learnMoreHref?: string
    learnMoreLabel?: string
  }
}

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`

export const services: Service[] = [
  {
    id: 'website',
    title: 'Website Development',
    menuDescription: 'Fast, SEO-ready websites and web apps',
    summary: 'Fast, mobile-first business websites and web applications built with Next.js and React — with technical SEO built in, not bolted on.',
    tags: ['Next.js', 'React', 'SEO-ready'],
    icon: Globe,
    href: '/website-development-pune',
    detail: {
      tag: 'Website Development',
      heading: 'Websites That Load Fast and Bring In Enquiries',
      description:
        'From a company website that brings in enquiries to a full web platform your team runs the business on — designed, built, and deployed by experienced engineers, with every page delivered as full HTML that search engines can read.',
      features: [
        'Business and company websites built with Next.js and React',
        'Customer portals, booking systems, and internal web tools',
        'Secure admin panels and reporting dashboards',
        'Website redesign and modernisation without losing search rankings',
        'Technical SEO: structured data, canonical URLs, sitemaps, and Core Web Vitals',
        'Hosting, CI/CD deployment, and ongoing support after launch',
      ],
      imageUrl: pexels(1181244),
      imageAlt: 'Developer building a website on a laptop',
      learnMoreHref: '/website-development-pune',
      learnMoreLabel: 'Explore website development in Pune',
    },
  },
  {
    id: 'software',
    title: 'Custom Software Development',
    menuDescription: 'Web platforms, APIs, and modernisation',
    summary: 'APIs, web platforms, admin portals, and enterprise systems built end to end — plus legacy modernisation, integrations, and database tuning.',
    tags: ['ASP.NET Core', 'React', 'SQL Server'],
    icon: Code2,
    href: '/services#software',
    detail: {
      tag: 'Custom Software',
      heading: 'Enterprise Software Development That Scales',
      description:
        "We design and build web applications, APIs, and enterprise systems tailored exactly to your requirements. Our engineering team brings senior-level discipline to every codebase — clean architecture, thorough testing, and documentation that doesn't rot.",
      features: [
        'Full-stack web application development (React, Next.js, Node.js, .NET, Java)',
        'RESTful and GraphQL API design and development',
        'Legacy modernisation: .NET MVC and Framework apps to .NET 8/9, monoliths to clean API layers',
        'Identity and integrations: OAuth 2.0, OIDC, SAML 2.0, Azure AD / Entra ID, Auth0, Okta',
        'Database performance audits with a prioritised fix-list within 5 business days',
        'AI features: LLM integration and Retrieval-Augmented Generation (RAG)',
      ],
      imageUrl: pexels(3861964),
      imageAlt: 'Software development team working on a custom solution',
    },
  },
  {
    id: 'dedicated-developers',
    title: 'Dedicated Developers',
    menuDescription: 'Assessed engineers who join your team',
    summary: 'Bring in one or more assessed developers managed by our technical lead. They plug into your Jira, standups, and Git — scale up or down each month.',
    tags: ['.NET', 'React', 'Azure'],
    icon: Users,
    href: '/services#dedicated-developers',
    detail: {
      tag: 'Dedicated Developers',
      heading: 'Add Experienced Engineers to Your Team',
      description:
        'Need more engineering capacity without a long hiring cycle? Our dedicated developers have been through a multi-stage technical assessment and have shipped real production systems. They work inside your tools and processes, with our technical lead accountable for their output.',
      features: [
        'One or more assessed developers — start with a single engineer if that is all you need',
        'Managed by our dedicated technical lead, who reviews their work',
        'Works directly in your Jira, standups, and Git workflow',
        'Interview the engineers before you commit',
        'Scale the team up or down each month on a monthly retainer',
        'NDA and IP assignment terms as standard',
      ],
      imageUrl: pexels(1181263),
      imageAlt: 'Two developers pair programming on a laptop',
    },
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & SEO',
    menuDescription: 'SEO, Google Ads, and social media',
    summary: 'SEO, local SEO and Google Business Profile, Google Ads, and social media marketing — with our engineers fixing the technical issues that hold growth back.',
    tags: ['SEO', 'Google Ads', 'Social Media'],
    icon: Megaphone,
    href: '/digital-marketing-pune',
    detail: {
      tag: 'Digital Marketing',
      heading: 'Get Found by Customers Already Searching for You',
      description:
        'A great website only pays off when the right people find it. Our digital marketing team runs SEO, paid search, and social media campaigns — with our engineers on hand to fix the technical issues that hold rankings and conversions back.',
      features: [
        'Search engine optimisation: technical audits, on-page SEO, and keyword research',
        'Local SEO and Google Business Profile optimisation for Pune searches',
        'Google Ads campaign setup, management, and conversion tracking',
        'Social media marketing on LinkedIn, Instagram, and Facebook',
        'Content marketing: blog articles and service pages that rank',
        'Google Analytics 4, Search Console, and Tag Manager setup and reporting',
      ],
      imageUrl: pexels(905163),
      imageAlt: 'Digital marketing analytics on a laptop',
      learnMoreHref: '/digital-marketing-pune',
      learnMoreLabel: 'Explore digital marketing services in Pune',
    },
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    menuDescription: 'Azure, cloud migration, and CI/CD',
    summary: 'Cloud architecture, migration from on-premise, and CI/CD pipelines on Azure, AWS, and Google Cloud — reliable, cost-efficient, and ready to scale.',
    tags: ['Azure', 'CI/CD', 'Terraform'],
    icon: Cloud,
    href: '/services#cloud',
    detail: {
      tag: 'Cloud & DevOps',
      heading: 'Cloud Infrastructure That Performs and Saves',
      description:
        "Whether you're migrating from on-premise or optimising an existing cloud setup, our cloud architects design infrastructure that is reliable, cost-efficient, and ready to scale. We work across AWS, Azure, and GCP.",
      features: [
        'Cloud readiness assessment and migration strategy',
        'AWS, Azure, and Google Cloud architecture design',
        'Lift-and-shift and re-architecture migrations, including on-prem to Azure',
        'CI/CD pipelines, containerisation, and deployment automation',
        'Infrastructure as Code (Terraform, CloudFormation)',
        'Cloud cost optimisation and disaster recovery planning',
      ],
      imageUrl: pexels(1181316),
      imageAlt: 'Cloud infrastructure architecture planning',
    },
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    menuDescription: 'iOS, Android, and cross-platform',
    summary: 'Polished, performant iOS and Android apps — native or cross-platform with React Native and Flutter — with seamless backend integration.',
    tags: ['React Native', 'Flutter', 'Swift'],
    icon: Smartphone,
    href: '/services#mobile',
    detail: {
      tag: 'Mobile Apps',
      heading: 'Mobile Experiences Your Users Will Love',
      description:
        'A great mobile app feels effortless — but building one takes serious engineering. We deliver polished, performant mobile applications for iOS and Android with seamless backend integration and a UX that converts.',
      features: [
        'Native iOS (Swift) and Android (Kotlin) development',
        'Cross-platform development with React Native and Flutter',
        'UI/UX design and user testing',
        'Backend API integration and real-time data sync',
        'App Store and Google Play submission and optimisation',
        'Ongoing maintenance, updates, and crash monitoring',
      ],
      imageUrl: pexels(1092644),
      imageAlt: 'Mobile app development on iOS and Android',
    },
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    menuDescription: 'Wireframes to design systems',
    summary: 'Responsive, pixel-perfect designs in Figma and Adobe XD — from wireframes to production-ready design systems with complete developer handoff.',
    tags: ['Figma', 'Design Systems'],
    icon: PenTool,
    href: '/services#design',
    detail: {
      tag: 'UI/UX Design',
      heading: 'Interfaces That Are Clear, Consistent, and Ready to Build',
      description:
        'Good design makes software easier to use and faster to build. We take products from early wireframes to production-ready design systems, with handoff documentation your developers can follow without guesswork.',
      features: [
        'Wireframing and interactive prototyping',
        'Responsive, pixel-perfect UI design in Figma and Adobe XD',
        'Design systems and reusable component libraries',
        'Complete developer handoff documentation',
        'Accessibility audits of existing interfaces',
        'Responsive layouts for mobile, tablet, and desktop',
      ],
      imageUrl: pexels(196644),
      imageAlt: 'Website wireframe sketches in a notebook',
    },
  },
  {
    id: 'qa',
    title: 'QA & Test Automation',
    menuDescription: 'Automated, load, and security testing',
    summary: 'Manual and automated UI and API testing with Playwright, Selenium, and Cypress, load testing with k6, and OWASP-based security scans.',
    tags: ['Playwright', 'k6', 'OWASP ZAP'],
    icon: TestTube2,
    href: '/services#qa',
    detail: {
      tag: 'QA & Testing',
      heading: 'Full QA Coverage, Not Just Happy Paths',
      description:
        'Bugs found in production cost far more than bugs found in testing. Our QA engineers combine manual testing with automated suites that run on every change, so releases ship with confidence.',
      features: [
        'Automated UI testing with Playwright, Selenium, and Cypress',
        'API testing for REST and GraphQL services',
        'Load and performance testing with k6 and JMeter',
        'OWASP-based security scans with OWASP ZAP',
        'Manual exploratory and regression testing',
      ],
      imageUrl: pexels(5926382),
      imageAlt: 'Automated test results running in a terminal on a laptop',
    },
  },
  {
    id: 'consulting',
    title: 'IT Consulting & Architecture',
    menuDescription: 'Roadmaps and technical reviews',
    summary: 'Technology roadmaps, architecture and Azure design reviews, build-vs-buy decisions, and fractional CTO advice. Billed hourly or as a day rate.',
    tags: ['Architecture', 'Azure', 'Roadmaps'],
    icon: Compass,
    href: '/services#consulting',
    detail: {
      tag: 'IT Consulting',
      heading: 'Strategy That Turns Technology Into Advantage',
      description:
        'Technology decisions made today shape your business for the next decade. Our senior consultants work alongside your leadership to define technology roadmaps, evaluate build-vs-buy decisions, and ensure your IT investments actually deliver the ROI they promise.',
      features: [
        'Technology roadmap development and prioritisation',
        'Architecture reviews: Azure design walkthroughs and clean architecture assessments',
        'Build vs. buy analysis and vendor evaluation',
        'API design and payments integration strategy',
        'CTO advisory and fractional technical leadership',
        'Technology due diligence for M&A and investment',
      ],
      imageUrl: pexels(3184291),
      imageAlt: 'IT strategy consulting session',
    },
  },
]

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id)
}
