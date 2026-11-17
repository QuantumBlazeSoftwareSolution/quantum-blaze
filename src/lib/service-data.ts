export interface Problem {
  icon: string;
  title: string;
  description: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  headline: string;
  subHeadline: string;
  description: string;
  problems: Problem[];
  features: Feature[];
  techStack: string[];
  pricing: PricingTier[];
  faqs: FAQ[];
  relatedProjectSlugs: string[];
  seo: {
    title: string;
    description: string;
  };
}

export const servicesData: ServiceData[] = [
  {
    slug: "pos-system",
    title: "POS & Billing Solutions",
    headline: "Modernize Your Checkout with Smart POS",
    subHeadline: "Target: Shops, Pharmacies, Restaurants, Supermarkets",
    description: "Streamline your retail operations with our cutting-edge Point of Sale systems. We provide comprehensive solutions to manage inventory, track sales, and enhance customer experience in real-time.",
    problems: [
      { icon: "Calculator", title: "Manual Billing Errors", description: "Stop losing money to human errors during checkout and calculation." },
      { icon: "PackageX", title: "Inventory Chaos", description: "Never run out of stock unexpectedly or overstock underperforming items." },
      { icon: "TrendingDown", title: "No Analytics", description: "Stop guessing what your best-selling products or peak hours are." },
      { icon: "Clock", title: "Slow Checkout", description: "Reduce long queues that frustrate your customers during peak hours." }
    ],
    features: [
      { icon: "Database", title: "Real-time Inventory", description: "Stock levels update instantly across all your branches and systems." },
      { icon: "Scan", title: "Barcode Scanning", description: "Lightning-fast checkout with robust barcode and QR code support." },
      { icon: "BarChart3", title: "Sales Analytics", description: "Deep insights into your daily, weekly, and monthly performance metrics." },
      { icon: "Network", title: "Multi-branch Support", description: "Manage multiple store locations from a single centralized dashboard." },
      { icon: "Printer", title: "Receipt Printing", description: "Seamless integration with thermal printers for instant receipt generation." },
      { icon: "Users", title: "Customer Management", description: "Track customer purchase history and run loyalty reward programs." }
    ],
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "Electron", "Flutter"],
    pricing: [
      { name: "Basic", price: "LKR 50,000", description: "Perfect for single-store small businesses.", features: ["Single register", "Basic inventory", "Email support"] },
      { name: "Standard", price: "LKR 120,000", description: "Ideal for growing businesses with multiple staff.", features: ["3 registers", "Advanced analytics", "24/7 support"] },
      { name: "Premium", price: "Custom", description: "For multi-branch enterprise operations.", features: ["Unlimited registers", "Multi-branch sync", "Dedicated account manager"] }
    ],
    faqs: [
      { question: "Is the POS system cloud-based or offline?", answer: "Our POS systems offer a hybrid approach. They work completely offline and automatically sync to the cloud when an internet connection is available." },
      { question: "Can I use my existing hardware?", answer: "Yes, our web and Electron-based solutions are compatible with most standard barcode scanners, thermal printers, and cash drawers." },
      { question: "Do you provide training for our staff?", answer: "Absolutely. We provide comprehensive onboarding and training sessions for your entire team." },
      { question: "Is it easy to migrate from my current system?", answer: "We offer data migration services to safely transfer your existing inventory and customer data into our new system." },
      { question: "Can I track my business from my phone?", answer: "Yes, our owner dashboard is fully responsive and can be accessed from any mobile device, giving you real-time insights." }
    ],
    relatedProjectSlugs: ["retail-pos-pro", "pharmacy-manager"],
    seo: {
      title: "Custom POS & Billing Systems | Quantum Blaze",
      description: "Fast, reliable, and scalable POS solutions for retail, restaurants, and supermarkets."
    }
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    headline: "Engaging Mobile Experiences that Convert",
    subHeadline: "Target: Startups, Enterprises, E-commerce",
    description: "We build native-quality cross-platform mobile applications that users love. From concept to app store launch, we deliver high-performance apps that scale with your business.",
    problems: [
      { icon: "Frown", title: "Poor User Experience", description: "Clunky interfaces that drive users away and hurt your brand." },
      { icon: "Snail", title: "Slow Performance", description: "Apps that take too long to load or consume too much battery." },
      { icon: "Smartphone", title: "Platform Fragmentation", description: "Struggling to maintain separate codebases for iOS and Android." },
      { icon: "Banknote", title: "High Dev Costs", description: "Spending twice the budget to reach both Apple and Google users." }
    ],
    features: [
      { icon: "Layers", title: "Cross-platform", description: "Write once, deploy anywhere using Flutter or React Native." },
      { icon: "WifiOff", title: "Offline-first", description: "Apps that remain functional even with poor or no internet connection." },
      { icon: "BellRing", title: "Push Notifications", description: "Engage users with timely, personalized alerts and updates." },
      { icon: "Sparkles", title: "60fps Animations", description: "Butter-smooth UI transitions that feel entirely native." },
      { icon: "TrendingUp", title: "App Store Optimization", description: "We help you rank higher on the App Store and Google Play." },
      { icon: "ShieldCheck", title: "Secure Data", description: "Enterprise-grade encryption and secure authentication flows." }
    ],
    techStack: ["Flutter", "React Native", "Firebase", "Node.js", "PostgreSQL"],
    pricing: [
      {
        name: "MVP",
        price: "LKR 35,000 - 60,000",
        description: "Perfect for testing your app idea in the market.",
        features: [
          "Offline app option",
          "Online app (no admin dashboard)",
          "Unlimited interfaces",
          "Average user traffic (1,000 - 1,500 daily if online)",
          "iOS & Android build",
          "Standard submission support"
        ]
      },
      {
        name: "Pro",
        price: "LKR 60,000 - 110,000",
        description: "Full-featured application for growing businesses.",
        features: [
          "All features in MVP included",
          "Shared online server",
          "Free sub-domain",
          "Full online functionality",
          "Web admin dashboard",
          "Average user traffic (Up to 3,000 - 4,500 daily)"
        ]
      },
      {
        name: "Enterprise",
        price: "LKR 110,000+",
        description: "Custom architecture designed for ultimate scale.",
        features: [
          "All features in Pro included",
          "System integrations & custom APIs",
          "Free premium domain",
          "Dedicated cloud server & storage",
          "Web + Mobile admin dashboard",
          "Average user traffic (4,500+ daily)"
        ]
      }
    ],
    faqs: [
      { question: "Do you develop for iOS or Android?", answer: "We develop for both! We use cross-platform frameworks like Flutter and React Native to deliver native-quality apps for both platforms simultaneously." },
      { question: "How long does it take to build an app?", answer: "A standard MVP takes about 2-3 months. More complex applications can take 4-6 months depending on the feature set." },
      { question: "Will you help us publish to the App Stores?", answer: "Yes, we handle the entire submission process for both the Apple App Store and Google Play Store." },
      { question: "Who owns the source code?", answer: "It depends on our project agreement. For custom client projects, once the final payment is successfully completed, we transfer the full source code ownership to you as agreed. However, for subscription-based or ready-made systems, the software is provided as a service (SaaS) and Quantum Blaze retains the intellectual property rights. We always clarify this during our initial proposal phase so you know exactly what to expect!" },
      { question: "Do you provide post-launch support?", answer: "Yes, we offer maintenance packages to ensure your app stays updated with the latest OS versions, new technologies, and runs smoothly." }
    ],
    relatedProjectSlugs: ["fitness-tracker-app", "ecommerce-mobile"],
    seo: {
      title: "Mobile App Development Services | Quantum Blaze",
      description: "High-performance iOS and Android mobile applications built with React Native and Flutter."
    }
  },
  {
    slug: "web-apps",
    title: "Web Application Development",
    headline: "Scalable Web Apps for Modern Businesses",
    subHeadline: "Target: Enterprises, SaaS founders, Startups",
    description: "Transform your complex business processes with custom web applications. We build secure, scalable, and responsive platforms that drive efficiency and growth.",
    problems: [
      { icon: "ServerCrash", title: "Outdated Legacy Systems", description: "Old software that slows down your team and limits growth." },
      { icon: "Gauge", title: "Poor Performance", description: "Websites that take ages to load, causing high bounce rates." },
      { icon: "ShieldAlert", title: "Security Vulnerabilities", description: "Risking sensitive customer data with outdated security practices." },
      { icon: "TrendingUp", title: "Scalability Issues", description: "Systems that crash when your traffic spikes during busy periods." }
    ],
    features: [
      { icon: "LayoutDashboard", title: "Custom SaaS Platforms", description: "Tailor-made software to perfectly fit your unique business model." },
      { icon: "Zap", title: "Real-time Features", description: "Live updates, chat, and collaborative tools built right in." },
      { icon: "Code2", title: "API-first Architecture", description: "Seamlessly integrate with your existing tools and services." },
      { icon: "Cloud", title: "Cloud-native", description: "Built from day one to scale on AWS, GCP, or Azure." },
      { icon: "Smartphone", title: "Progressive Web Apps", description: "Web apps that install and feel like native mobile applications." },
      { icon: "Lock", title: "Enterprise Security", description: "Robust RBAC, SSO integration, and data encryption." }
    ],
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    pricing: [
      { name: "Starter", price: "$8,000+", description: "For simple internal tools or MVPs.", features: ["Basic auth", "CRUD operations", "Standard UI components"] },
      { name: "Growth", price: "$18,000+", description: "For standard SaaS platforms.", features: ["Complex workflows", "Payment integration", "Custom dashboards"] },
      { name: "Scale", price: "Custom", description: "For large enterprise systems.", features: ["Microservices", "Advanced security", "SLA guarantees"] }
    ],
    faqs: [
      { question: "What is the difference between a website and a web app?", answer: "A website is mostly informational (like a brochure), while a web app is interactive and allows users to perform complex tasks, like a CRM or a SaaS platform." },
      { question: "Will my web app work on mobile devices?", answer: "Absolutely. All our web applications are fully responsive and optimized for seamless use on smartphones, tablets, and desktops." },
      { question: "Can you integrate with our existing software?", answer: "Yes, we have extensive experience building API integrations for CRMs, ERPs, payment gateways, and other third-party services." },
      { question: "How secure will my application be?", answer: "Security is our top priority. We implement industry best practices, including data encryption, secure authentication (like OAuth/JWT), and regular security audits." },
      { question: "Do you offer SLA agreements?", answer: "Yes, for our enterprise clients we offer comprehensive Service Level Agreements ensuring maximum uptime and rapid response times." }
    ],
    relatedProjectSlugs: ["saas-dashboard", "logistics-erp"],
    seo: {
      title: "Custom Web Application Development | Quantum Blaze",
      description: "Secure and scalable custom web applications, SaaS platforms, and enterprise software."
    }
  },
  {
    slug: "websites",
    title: "Website Development",
    headline: "Stunning Websites that Drive Results",
    subHeadline: "Target: SMEs, Startups, Personal brands",
    description: "Your website is your digital storefront. We design and develop lightning-fast, SEO-optimized websites that turn visitors into loyal customers.",
    problems: [
      { icon: "Ghost", title: "No Online Presence", description: "Missing out on potential customers searching for your services." },
      { icon: "Hourglass", title: "Slow Loading Websites", description: "Losing visitors because your site takes more than 3 seconds to load." },
      { icon: "MonitorSmartphone", title: "Not Mobile-friendly", description: "Providing a terrible experience for the majority of your mobile visitors." },
      { icon: "SearchX", title: "Poor SEO", description: "Being buried on page 10 of Google search results." }
    ],
    features: [
      { icon: "Layout", title: "Responsive Design", description: "Flawless rendering on desktops, tablets, and smartphones." },
      { icon: "Search", title: "SEO Optimized", description: "Built with technical SEO best practices to help you rank higher." },
      { icon: "Edit", title: "CMS Integration", description: "Easily manage and update your content without writing code." },
      { icon: "Zap", title: "Fast Loading", description: "Optimized assets and modern frameworks for sub-second load times." },
      { icon: "LineChart", title: "Analytics Ready", description: "Integrated with Google Analytics and user tracking tools." },
      { icon: "Paintbrush", title: "Custom UI/UX", description: "Unique designs that perfectly align with your brand identity." }
    ],
    techStack: ["Next.js", "React", "WordPress", "Tailwind CSS", "Vercel"],
    pricing: [
      { name: "Landing Page", price: "$1,500+", description: "High-converting single page site.", features: ["Custom design", "Contact form", "Basic SEO"] },
      { name: "Corporate", price: "$3,500+", description: "Multi-page company website.", features: ["CMS integration", "Blog setup", "Advanced SEO"] },
      { name: "E-commerce", price: "$6,000+", description: "Full online store setup.", features: ["Payment gateway", "Inventory sync", "Cart optimization"] }
    ],
    faqs: [
      { question: "Do you use templates or custom designs?", answer: "We primarily build custom designs tailored to your brand, though we can adapt premium themes if you have a tight budget." },
      { question: "Will I be able to update the content myself?", answer: "Yes! We integrate modern Content Management Systems (CMS) like Sanity, WordPress, or Strapi so you can easily edit text and images." },
      { question: "Do you provide hosting and domain registration?", answer: "We can help you set up hosting on platforms like Vercel or AWS, and assist with domain registration, ensuring you have full ownership." },
      { question: "Are your websites optimized for Google?", answer: "Yes, every site we build follows strict technical SEO guidelines, ensuring fast load times, proper metadata, and clean semantic HTML." },
      { question: "How long does it take to build a website?", answer: "A standard corporate website typically takes 4-6 weeks from initial design to final launch." }
    ],
    relatedProjectSlugs: ["corporate-site", "boutique-ecommerce"],
    seo: {
      title: "Professional Website Development | Quantum Blaze",
      description: "Fast, responsive, and SEO-optimized websites for modern businesses."
    }
  },
  {
    slug: "saas-development",
    title: "Enterprise SaaS Solutions",
    headline: "Scale Worldwide with Custom SaaS Platforms",
    subHeadline: "Target: Startup Founders, Enterprises, Product Owners",
    description: "We architect and build scalable, multi-tenant SaaS platforms that power modern subscription businesses. From MVP to global scale, we handle the complex engineering behind subscription management, security, and high performance.",
    problems: [
      { icon: "ShieldAlert", title: "Tenant Isolation Risks", description: "Ensuring database and app layer separation between your premium clients." },
      { icon: "CreditCard", title: "Billing Complexity", description: "Handling monthly, annual, usage-based subscriptions and automated invoices." },
      { icon: "Activity", title: "Slow Scaling Infrastructure", description: "System crashes or server slowdowns when hundreds of organizations active concurrently." },
      { icon: "Key", title: "User Roles & Permissions", description: "Struggling to build robust Role-Based Access Control (RBAC) and SSO integrations." }
    ],
    features: [
      { icon: "Users", title: "Multi-tenant Architecture", description: "Secure, isolated data spaces for every business tenant utilizing your SaaS." },
      { icon: "CreditCard", title: "Subscription Billing", description: "Out-of-the-box Stripe or custom payment gateway integrations with recurring logic." },
      { icon: "LayoutDashboard", title: "Analytics Dashboards", description: "Provide tenants with beautiful tracking panels for their unique usage statistics." },
      { icon: "Key", title: "RBAC & SSO Integration", description: "Granular administrative privileges, OAuth, and Enterprise SSO integrations." },
      { icon: "Database", title: "Automated Data Backups", description: "Daily, point-in-time automated backups for mission-critical client databases." },
      { icon: "Cpu", title: "Custom API Access", description: "Allow your SaaS users to build integrations using developer API keys." }
    ],
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "AWS", "Docker", "Tailwind CSS"],
    pricing: [
      {
        name: "SaaS MVP",
        price: "$8,500+",
        description: "Perfect for validating your product idea with initial buyers.",
        features: [
          "Multi-tenant logic",
          "Standard UI/UX layout",
          "Stripe/PayPal integration",
          "Essential admin panel",
          "Basic analytics dashboard",
          "3 months maintenance support"
        ]
      },
      {
        name: "SaaS Pro",
        price: "$18,000+",
        description: "Full-scale platform built for commercial commercialization.",
        features: [
          "All features in SaaS MVP",
          "Advanced role privileges (RBAC)",
          "Usage-based billing metrics",
          "Custom subdomain generator",
          "Advanced metrics & reporting",
          "6 months premium maintenance"
        ]
      },
      {
        name: "SaaS Enterprise",
        price: "Custom",
        description: "High performance systems built for massive user numbers.",
        features: [
          "All features in SaaS Pro",
          "Dedicated server cluster",
          "Enterprise SSO integration",
          "Developer API keys access",
          "White-label branding options",
          "SLA & Dedicated technical support"
        ]
      }
    ],
    faqs: [
      { question: "What is a multi-tenant SaaS architecture?", answer: "Multi-tenancy means a single software application serves multiple businesses (tenants). Each business's data is isolated and invisible to others, sharing the system resources safely." },
      { question: "How do you handle automated billing?", answer: "We integrate specialized billing partners like Stripe Billing, Recurly, or Chargebee. They handle recurring invoices, card storage, refunds, and dunning workflows automatically." },
      { question: "Can we migrate our current users to the new SaaS platform?", answer: "Yes, we build secure data migration pipelines to bring your existing accounts, user records, and database profiles into the new architecture." },
      { question: "Who owns the SaaS code?", answer: "It depends on our project agreement. For custom client projects, once the final payment is successfully completed, we transfer the full source code ownership to you as agreed. However, for subscription-based or ready-made systems, the software is provided as a service (SaaS) and Quantum Blaze retains the intellectual property rights. We always clarify this during our initial proposal phase so you know exactly what to expect!" },
      { question: "How secure is the client data?", answer: "We deploy standard encryption protocols (SSL/TLS for transit, AES-256 for data at rest), strict row-level database security policies, and continuous cloud firewalls." }
    ],
    relatedProjectSlugs: ["saas-dashboard", "logistics-erp"],
    seo: {
      title: "Enterprise SaaS Development Services | Quantum Blaze",
      description: "Scale your business worldwide with high-performance multi-tenant SaaS product engineering."
    }
  }
];
