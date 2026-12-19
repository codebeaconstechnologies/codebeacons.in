'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import SectionTag from '@/components/ui/SectionTag'
import FadeUp from '@/components/ui/FadeUp'

const stack = [
  {
    category: 'BACKEND',
    color: 'text-teal-700',
    items: ['.NET 3.1–10', 'ASP.NET Core', 'C#', 'Entity Framework Core', 'Dapper', 'Clean Architecture', 'CQRS', 'MediatR', 'Hangfire', 'Node.js', 'REST', 'GraphQL'],
  },
  {
    category: 'AUTH & IDENTITY',
    color: 'text-blue-700',
    items: ['OAuth 2.0', 'OIDC', 'SAML 2.0', 'PKCE', 'Azure AD / Entra ID', 'Auth0', 'Okta', 'Keycloak', 'IdentityServer4', 'Duende IdentityServer', 'JWT', 'MFA / TOTP', 'WebAuthn / FIDO2'],
  },
  {
    category: 'AZURE PLATFORM',
    color: 'text-cyan-800',
    items: ['Azure App Service', 'Azure Functions', 'Azure Service Bus', 'Azure Blob Storage', 'Azure SignalR', 'Azure API Management', 'Azure Key Vault', 'Azure Monitor', 'Application Insights', 'Container Apps', 'Azure OpenAI', 'Cosmos DB'],
  },
  {
    category: 'PAYMENTS',
    color: 'text-green-700',
    items: ['Stripe', 'Stripe Connect', 'Stripe Billing', 'PayPal REST', 'Braintree', 'Mollie', 'Adyen', 'GoCardless SEPA', 'Webhook idempotency', 'Payment reconciliation'],
  },
  {
    category: 'MESSAGING & COMMS',
    color: 'text-purple-700',
    items: ['Twilio SMS', 'Twilio Voice', 'Twilio Verify OTP', 'Vonage / Nexmo', 'SendGrid', 'Mailgun', 'Azure Communication Services', 'Firebase FCM', 'RabbitMQ', 'Azure Service Bus', 'Dead-letter handling', 'Retry policies'],
  },
  {
    category: 'FRONTEND',
    color: 'text-amber-700',
    items: ['React', 'Next.js', 'TypeScript', 'Angular 16+', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'React Query'],
  },
  {
    category: 'DATA & ANALYTICS',
    color: 'text-orange-700',
    items: ['SQL Server 2016–2022', 'PostgreSQL', 'MongoDB', 'CosmosDB', 'LINQ', 'Stored Procedures', 'Query optimisation', 'Index tuning'],
  },
  {
    category: 'QA & TESTING',
    color: 'text-red-700',
    items: ['Playwright', 'Selenium', 'Cypress', 'k6', 'JMeter', 'OWASP ZAP', 'Manual testing', 'API testing'],
  },
  {
    category: 'DESIGN',
    color: 'text-pink-700',
    items: ['Figma', 'Adobe XD', 'Design Systems', 'Responsive design', 'Wireframing', 'Prototyping', 'Developer handoff', 'Accessibility audit'],
  },
  {
    category: 'DEVOPS & CI/CD',
    color: 'text-teal-700',
    items: ['Azure DevOps', 'GitHub Actions', 'Docker', 'Terraform', 'Kubernetes (AKS)', 'CI/CD pipelines', 'IIS', 'NGINX'],
  },
]

export default function TechStackSection() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const baseId = useId()

  const focusTab = (index: number) => {
    const next = (index + stack.length) % stack.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); focusTab(index + 1) }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); focusTab(index - 1) }
    else if (e.key === 'Home') { e.preventDefault(); focusTab(0) }
    else if (e.key === 'End') { e.preventDefault(); focusTab(stack.length - 1) }
  }

  return (
    <section className="section bg-dark-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="mb-10 max-w-3xl">
          <SectionTag label="Technology" tone="coral" className="mb-4" />
          <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-3 tracking-tight">
            The complete technology picture
          </h2>
          <p className="text-slate-500 text-lg">
            Every technology listed here reflects hands-on production experience — built and
            shipped on live enterprise systems, not just ticked on a skills matrix.
          </p>
        </FadeUp>

        <FadeUp>
          <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-4 sm:p-6">
            {/* Tabs: horizontal scroll on mobile, wrapping row on larger screens */}
            <div
              role="tablist"
              aria-label="Technology categories"
              aria-orientation="horizontal"
              className="flex sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible pb-4 mb-5 -mx-1 px-1 border-b border-slate-100"
            >
              {stack.map((group, i) => {
                const selected = i === active
                return (
                  <button
                    key={group.category}
                    ref={(el) => { tabRefs.current[i] = el }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel-${i}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onTabKeyDown(e, i)}
                    className={`relative flex-shrink-0 text-left px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider whitespace-nowrap transition-colors ${
                      selected ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800 hover:bg-dark-2'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="tech-tab-bg"
                        className="absolute inset-0 rounded-xl bg-coral/10 border border-coral/25"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{group.category}</span>
                  </button>
                )
              })}
            </div>

            {/* Panels: every panel stays in the HTML so all technologies remain crawlable */}
            <div className="min-h-[7rem]">
              {stack.map((group, i) => (
                <div
                  key={group.category}
                  role="tabpanel"
                  id={`${baseId}-panel-${i}`}
                  aria-labelledby={`${baseId}-tab-${i}`}
                  hidden={i !== active}
                >
                  <h3 className={`text-sm font-bold tracking-widest mb-4 ${group.color}`}>{group.category}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item, j) => (
                      <motion.li
                        key={`${active === i ? 'on' : 'off'}-${item}`}
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.25, delay: j * 0.025 }}
                        className="px-3.5 py-1.5 rounded-full bg-dark-2 border border-slate-100 text-sm text-slate-600 hover:border-primary/30 hover:text-primary transition-colors"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
