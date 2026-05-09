export const CATEGORIES = [
  {
    name: "Website",
    description: "Full-stack and frontend templates for modern web apps.",
    subcategories: ["All", "Frontend Only", "Backend Only"],
  },
  { 
    name: "Mobile Apps",
    description: "Cross-platform mobile kits for iOS and Android.",
  },
  { 
    name: "Extensions",
    description: "Browser add-ons and productivity tools.",
  },
  { 
    name: "AI Agents",
    description: "Smart automation and natural language bots.",
  },
];

export const MOCK_PRODUCTS = [
  {
    id: 1,
    title: "Aura - Premium Dashboard",
    category: "Website",
    subcategory: "Frontend Only",
    price: 49,
    date: "2026-05-01",
    popularity: 95,
    isNew: true,
    description: "Sleek, modern admin dashboard template built with React, Framer Motion, and Tailwind CSS. Perfect for SaaS founders who need a head start on their internal tools.",
    features: ["Responsive Design", "Dark/Light Mode", "Framer Motion Animations", "Custom Chart Components"],
    tags: ["React", "Tailwind", "Next.js"]
  },
  {
    id: 2,
    title: "Nova API Gateway",
    category: "Website",
    subcategory: "Backend Only",
    price: 89,
    date: "2026-04-20",
    popularity: 82,
    description: "High-performance Node.js API gateway with rate limiting, analytics, and authentication. Designed for micro-services architectures needing centralized control.",
    features: ["Rate Limiting", "JWT Authentication", "Redis Integration", "Auto-scaling Ready"],
    tags: ["Node.js", "Express", "Redis"]
  },
  {
    id: 3,
    title: "Lumina AI Chatbot",
    category: "AI Agents",
    price: 129,
    date: "2026-05-04",
    popularity: 98,
    description: "Plug-and-play AI customer support agent tailored for e-commerce integration. Natural language understanding out of the box with custom training capability.",
    features: ["Gemini AI Integrated", "Custom Knowledge Base", "Multi-language Support", "Analytics Dashboard"],
    tags: ["AI", "Gemini", "Typescript"]
  },
  {
    id: 4,
    title: "Zenith Fitness App",
    category: "Mobile Apps",
    price: 69,
    date: "2026-03-15",
    popularity: 75,
    description: "Complete React Native fitness app kit with pre-built components and workout modules. Includes interactive workout trackers and meal planners.",
    features: ["React Native", "Offline Persistence", "Health Kit Ready", "Modern UI Kit"],
    tags: ["Mobile", "React Native", "Expo"]
  },
  {
    id: 5,
    title: "Crypto Tracker Pro",
    category: "Website",
    subcategory: "Frontend Only",
    price: 39,
    date: "2026-04-10",
    popularity: 88,
    isSale: true,
    discount: 15,
    description: "Real-time cryptocurrency tracking dashboard with advanced interactive charts. Connects to major trading APIs for live price feeds.",
    features: ["Real-time Websockets", "Advanced Charts", "Whale Tracker", "Portfolio Management"],
    tags: ["Crypto", "D3.js", "Websockets"]
  },
  {
    id: 6,
    title: "SEO Optimizer Plugin",
    category: "Extensions",
    price: 29,
    date: "2026-02-28",
    popularity: 65,
    description: "Browser extension for real-time on-page SEO analysis and automated insights. Helps content creators optimize their pages for search engines instantly.",
    features: ["Keyword Density Tool", "Meta Tags Review", "Schema Generator", "Performance Checker"],
    tags: ["Chrome Extension", "Typescript", "SEO"]
  },
  {
    id: 7,
    title: "Solo Leveling Engine",
    category: "Website",
    subcategory: "Backend Only",
    price: 199,
    date: "2026-05-05",
    popularity: 92,
    description: "Robust scalable microservices engine written in Go and Rust for massive concurrency. Built for high-traffic platforms needing low latency.",
    features: ["Go / Rust Core", "gRPC Communication", "Kubernetes Native", "Auto-healing Nodes"],
    tags: ["Go", "Rust", "Infrastructure"]
  },
  {
    id: 8,
    title: "Vivid UI Kit",
    category: "Website",
    subcategory: "Frontend Only",
    price: 35,
    date: "2026-05-06",
    popularity: 120,
    description: "A vibrant and versatile UI kit for modern web applications. Includes over 100+ components designed with Tailwind CSS and accessible patterns.",
    features: ["100+ Components", "Accessible", "Framer Motion included", "Design System"],
    tags: ["UI Kit", "Tailwind", "Design"]
  },
  {
    id: 9,
    title: "Echo Voice AI",
    category: "AI Agents",
    price: 159,
    date: "2026-05-06",
    popularity: 110,
    description: "Advanced voice synthesis and recognition engine. Real-time processing with low latency for interactive voice responses.",
    features: ["Real-time STT/TTS", "Custom Voice Training", "Low Latency", "API Documentation"],
    tags: ["Voice AI", "Python", "Websockets"]
  },
  {
    id: 10,
    title: "Swift Delivery App",
    category: "Mobile Apps",
    price: 99,
    date: "2026-05-06",
    popularity: 85,
    isNew: true,
    isSale: true,
    discount: 10,
    description: "Complete delivery management app with real-time tracking, driver profiles, and secure payment integration. Built for scale and reliability.",
    features: ["Real-time Tracking", "Payment Gateway", "Driver Panel", "Customer Support"],
    tags: ["React Native", "Firebase", "Geolocation"]
  }
];
