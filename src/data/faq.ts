export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  highlightClass: "figma-hl-blue" | "figma-hl-green" | "figma-hl-yellow" | "figma-hl-coral" | "figma-hl-purple";
}

export const FAQ_SECTION = {
  titleFirst: "Frequently",
  titleSecond: "Asked",
  introPrefix: "Straightforward answers on how we scope, build, and",
  introHighlight: "support your systems",
  introSuffix: ".",
  contactNote: "Have a question not listed here?",
  contactLinkLabel: "Message us on WhatsApp",
} as const;

export const FAQ_CONTENT: readonly FaqItem[] = [
  {
    id: "start-process",
    question: "How do we start a project with Fount Software?",
    answer:
      "Send us a message on WhatsApp with a brief summary of what you want to build or fix. We will schedule a short technical call, map out the scope, and follow up with a clear timeline and fixed proposal before any work begins.",
    highlightClass: "figma-hl-blue",
  },
  {
    id: "timeline",
    question: "How long does a typical build take?",
    answer:
      "Focused company websites and security audits usually take 2 to 4 weeks. Custom web applications, native Android apps, and IoT integrations typically run 6 to 12 weeks depending on complexity, delivered in weekly working milestones.",
    highlightClass: "figma-hl-green",
  },
  {
    id: "ownership",
    question: "Do we get full ownership of the source code and infrastructure?",
    answer:
      "Yes. Upon project completion, all custom source code, documentation, and deployment configurations belong entirely to you. We build in clean, standard repositories so your team is never locked in.",
    highlightClass: "figma-hl-yellow",
  },
  {
    id: "hosting-maintenance",
    question: "Can you handle hosting, updates, and monitoring after launch?",
    answer:
      "We offer managed hosting and ongoing maintenance retainers. That covers server provisioning, SSL, automated backups, security patches, uptime monitoring, and fast response whenever you need new features.",
    highlightClass: "figma-hl-coral",
  },
  {
    id: "existing-systems",
    question: "Can you audit or take over an existing codebase?",
    answer:
      "Frequently. We can run a penetration test and architecture review on your current app or server first, give you a prioritized remediation report, and either harden it alongside your team or take over maintenance directly.",
    highlightClass: "figma-hl-purple",
  },
  {
    id: "pricing",
    question: "How is pricing structured?",
    answer:
      "Well-defined projects are quoted at a fixed milestone-based price so there are no surprises. For evolving products, managed hosting, or dedicated engineering support, we offer straightforward monthly retainers.",
    highlightClass: "figma-hl-blue",
  },
] as const;
