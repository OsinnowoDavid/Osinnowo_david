export type Role = { title: string; company: string; period: string; tags: string[]; bullets: string[] };
export type Project = { name: string; description: string; image: any; tags: string[]; links: { label: string; href: string }[]; cover: string };
import closecarbon from "../public/closecarbon.webp";
import klimateRide from "../public/klimateRide.webp";
import facecard from "../public/facecard.jpeg";
export const profile = {
  name: "Osinnowo David Adewale",
  email: "davidadewale151@gmail.com",
  phone: "08135880678",
  github: "https://github.com/OsinnowoDavid",
  linkedin: "https://www.linkedin.com/in/osinnowo-david-4a257b300",
  youtube: "https://www.youtube.com/@davidadewale2455",
};

export const roles: Role[] = [
  {
    "title": "Software Engineer",
    "company": "Netzence",
    "period": "Jun 2025 – Present",
    "tags": [
      "React",
      "React Native",
      "TypeScript",
      "Three.js",
      "Web3",
      "Testing"
    ],
    "bullets": [
      "Built and maintain the Close Carbon web app with React, Tailwind CSS, Three.js and Web3, plus its admin dashboard.",
      "Maintain the KlimateRide rider app in React Native and TypeScript: trip monitoring, sharing, booking and tracking, stacked trips, in-app wallets, SOS and emergency contacts.",
      "Wrote automated tests for mobile modules to improve regression coverage.",
      "Run quality assurance testing and code reviews."
    ]
  },
  {
    "title": "Team Lead / Software Developer",
    "company": "VSave",
    "period": "Nov 2024 – Apr 2025",
    "tags": [
      "Leadership"
    ],
    "bullets": [
      "Led the team and debugged software issues to improve performance.",
      "Researched and integrated modern technologies to raise project quality."
    ]
  },
  {
    "title": "Full Stack Developer",
    "company": "Borgestech",
    "period": "Feb 2024 – Sep 2024",
    "tags": [
      "React Native",
      "Node.js",
      "Fintech"
    ],
    "bullets": [
      "Built and maintained the Face-card fintech mobile app.",
      "Built and maintained the My-Change mobile app."
    ]
  },
  {
    "title": "Full Stack Developer",
    "company": "Lexis Development Ltd",
    "period": "Aug 2023 – Jan 2024",
    "tags": [
      "React Native",
      "Node.js"
    ],
    "bullets": [
      "Developed mobile application solutions for estate management.",
      "Reviewed code and gave constructive feedback."
    ]
  },
  {
    "title": "Full Stack Developer",
    "company": "Bloozon International",
    "period": "Jan 2023 – Jul 2023",
    "tags": [
      "React",
      "React Native",
      "Expo",
      "Node.js",
      "E-commerce"
    ],
    "bullets": [
      "Built and maintained e-commerce web and mobile apps.",
      "Developed front-end and back-end components for multi-platform projects.",
      "Built cross-platform apps with React Native and Expo."
    ]
  }
];

export const projects: Project[] = [
  {
    "name": "Close Carbon",
    "image": closecarbon,
    "description": "A digital platform for real-time emissions monitoring, transparent verification and blockchain-backed incentives that turn climate action into measurable impact.",
    "tags": [
      "React",
      "Three.js",
      "Web3"
    ],
    "links": [
      {
        "label": "Visit site",
        "href": "https://www.closecarbon.com"
      }
    ],
    "cover": "<rect width=\"300\" height=\"140\" fill=\"var(--soft)\"/><circle cx=\"150\" cy=\"70\" r=\"52\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><ellipse cx=\"150\" cy=\"70\" rx=\"22\" ry=\"52\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M98 70h104M106 46h88M106 94h88\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><circle cx=\"198\" cy=\"38\" r=\"9\" fill=\"var(--ok)\"/>"
  },
  {
    "name": "KlimateRide",
    "image": klimateRide,
    "description": "A ride-hailing mobile app for riders and drivers, with live trip tracking, wallets and SOS.",
    "tags": [
      "React Native",
      "TypeScript",
      "Testing"
    ],
    "links": [
      {
        "label": "Rider app",
        "href": "https://apps.apple.com/ng/app/klimateride/id6760543950"
      },
      {
        "label": "Driver app",
        "href": "https://apps.apple.com/ng/app/klimateride-driver/id6760544209"
      },
      {
        "label": "Website",
        "href": "https://klimateride.com"
      }
    ],
    "cover": "<rect width=\"300\" height=\"140\" fill=\"var(--soft)\"/><path d=\"M24 112C86 112 72 40 142 52s70 60 134-22\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"4\" stroke-dasharray=\"1 10\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"112\" r=\"9\" fill=\"var(--ink)\"/><circle cx=\"276\" cy=\"30\" r=\"14\" fill=\"var(--accent)\"/><circle cx=\"276\" cy=\"30\" r=\"5\" fill=\"var(--bg)\"/>"
  },
  {
    "name": "Face-card",
    "image": facecard,
    "description": "A fintech mobile app where transactions are authenticated with facial recognition and a personal code.",
    "tags": [
      "React Native",
      "Fintech"
    ],
    "links": [
      {
        "label": "App Store",
        "href": "https://apps.apple.com/ng/app/facecard/id6448807967"
      }
    ],
    "cover": "<rect width=\"300\" height=\"140\" fill=\"var(--soft)\"/><rect x=\"70\" y=\"24\" width=\"160\" height=\"94\" rx=\"14\" fill=\"var(--accent)\"/><circle cx=\"118\" cy=\"68\" r=\"22\" fill=\"none\" stroke=\"var(--accent-ink)\" stroke-width=\"3\"/><circle cx=\"111\" cy=\"64\" r=\"2.5\" fill=\"var(--accent-ink)\"/><circle cx=\"125\" cy=\"64\" r=\"2.5\" fill=\"var(--accent-ink)\"/><path d=\"M110 75q8 7 16 0\" fill=\"none\" stroke=\"var(--accent-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M160 54h54M160 72h40M160 98h54\" stroke=\"var(--accent-ink)\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".8\"/>"
  },
  {
    "name": "E-commerce platform",
    "image": "",
    "description": "A responsive full-stack store built with React.js and Node.js, with an automated background removal tool for product images.",
    "tags": [
      "React",
      "Node.js",
      "E-commerce"
    ],
    "links": [],
    "cover": "<rect width=\"300\" height=\"140\" fill=\"var(--soft)\"/><g fill=\"var(--surface)\" stroke=\"var(--line)\"><rect x=\"40\" y=\"22\" width=\"64\" height=\"48\" rx=\"8\"/><rect x=\"118\" y=\"22\" width=\"64\" height=\"48\" rx=\"8\"/><rect x=\"196\" y=\"22\" width=\"64\" height=\"48\" rx=\"8\"/><rect x=\"40\" y=\"82\" width=\"64\" height=\"38\" rx=\"8\"/><rect x=\"196\" y=\"82\" width=\"64\" height=\"38\" rx=\"8\"/></g><rect x=\"118\" y=\"82\" width=\"64\" height=\"38\" rx=\"8\" fill=\"var(--accent)\"/><circle cx=\"150\" cy=\"46\" r=\"12\" fill=\"var(--accent)\"/>"
  },
  {
    "name": "Cooperative and fintech apps",
    "image": "",
    "description": "Financial systems where users manage savings, get loans, monitor credit scores and see automated interest calculations.",
    "tags": [
      "Node.js",
      "Fintech"
    ],
    "links": [],
    "cover": "<rect width=\"300\" height=\"140\" fill=\"var(--soft)\"/><path d=\"M30 118h240\" stroke=\"var(--muted)\" stroke-width=\"2\"/><rect x=\"50\" y=\"84\" width=\"28\" height=\"34\" rx=\"5\" fill=\"var(--accent)\" opacity=\".5\"/><rect x=\"98\" y=\"64\" width=\"28\" height=\"54\" rx=\"5\" fill=\"var(--accent)\" opacity=\".7\"/><rect x=\"146\" y=\"46\" width=\"28\" height=\"72\" rx=\"5\" fill=\"var(--accent)\"/><rect x=\"194\" y=\"26\" width=\"28\" height=\"92\" rx=\"5\" fill=\"var(--ok)\"/><path d=\"M62 70L112 52 160 34 208 16\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\" stroke-dasharray=\"4 6\"/>"
  }
];

/** Skill categories shown in the 3D scene and the list view. */
export const groups: Record<string, string[]> = {
  "Core": [
    "TypeScript",
    "JavaScript",
    "React",
    "React Native",
    "Next.js",
    "Expo"
  ],

  "Backend": [
    "Node.js",
    "Hono",
    "Express",
    "REST APIs",
    "WebSockets",
    "Webhooks",
    "Multi-tenant architecture",
    "Role-based access control"
  ],
  "Mobile": [
    "Expo EAS",
    "Kotlin native modules",
    "Android background services",
    "WorkManager",
    "App Store releases",
    "Google Play releases"
  ],
  "Website": [
    "Next.js",
    "React",
    "TypeScript",
    "tailwind CSS",
  ],
  "Testing": [
    "Jest",
    "Vitest",
    "Playwright",
    "Testing Library",
    "MSW"
  ],
  "Infrastructure": [
    "Docker",
    "Linux",
    "GitHub Actions",
    "Cloudflare",
    "CI/CD"
  ],
  "Also": [
    "Python",
    "Three.js",
    "Web3"
  ],
  "Learning": [
    "Generative AI"
  ]
};

/** Skills that can filter the experience and projects. */
export const filterable: string[] = [
  "React",
  "React Native",
  "TypeScript",
  "Node.js",
  "Three.js",
  "Web3",
  "Testing",
  "Expo",
  "Fintech",
  "E-commerce"
];

export const categoryLines: Record<string, string> = {
  "Core": "My daily toolkit: TypeScript and React, on the web and on mobile.",
  "Backend": "APIs and real-time services, built multi-tenant and role-aware.",
  "Mobile": "From Expo builds to native Kotlin modules and store releases.",
    "Website": "Web apps with Next.js, React and Tailwind CSS, shipped to real users.",
  "Testing": "Tests that give me confidence on every release.",
  "Infrastructure": "Docker, CI/CD and Cloudflare to ship reliably.",
  "Also": "A few extras: Python, Three.js and Web3.",
  "Learning": "Right now I’m learning generative AI."
};
