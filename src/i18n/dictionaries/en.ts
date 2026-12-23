import type { Dictionary } from "./types";

export const en: Dictionary = {
  header: {
    homeLabel: "eGenHub home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuLabel: "Menu",
    closeLabel: "Close",
    navigationLabel: "Main navigation",
    languageSwitchLabel: "Türkçeye geç",
    liveLabel: "Reach us now",
    callLabel: "Call",
    menuItems: [
      { number: "01", label: "Home", route: "/" },
      { number: "02", label: "Services", route: "/services" },
      {
        number: "03",
        label: "Packages",
        overview: { label: "All Packages", route: "/packages" },
        children: [
          { label: "Website", route: "/websites" },
          { label: "Social Media", route: "/social-media" },
          { label: "SEO-GEO", route: "/seo-geo" },
        ],
      },
      { number: "04", label: "References", route: "/references" },
      { number: "05", label: "About Us", route: "/about" },
      { number: "06", label: "FAQ", route: "/faq" },
      { number: "07", label: "Blog", route: "/blog" },
      { number: "08", label: "Contact", route: "/contact" },
    ],
  },
  floatingBar: {
    navigationLabel: "Quick contact",
    phoneLabel: "Call us",
    whatsappLabel: "Message us on WhatsApp",
    meeting: "Request a Meeting",
    meetingLabel: "Request a Meeting: go to the online meeting form",
    quote: "Get a Quote",
    quoteLabel: "Get a Quote: go to the project form",
  },
  hero: {
    eyebrow: "Digital Marketing Agency | From İzmir to the world",
    titleLine: "Designing the Future of Brands with",
    titleHighlight: "Integrated Digital Solutions",
    description:
      "We design brands, platforms and digital experiences where strategy, design and technology work as one.",
    contact: "Contact",
    explore: "Explore our range",
    scrollLabel: "Scroll",
    scrollAriaLabel: "Scroll and explore",
  },
  featured: {
    heading: "eGenHub highlights",
    stats: [
      { label: "Projects Delivered", valueLabel: "More than 150" },
      { label: "Industries", valueLabel: "More than 20" },
      { label: "Digital Solutions", valueLabel: "360 degrees" },
      { label: "Original Approach", valueLabel: "100 percent" },
      {
        label: "Creative Possibilities",
        valueLabel: "Infinite creative possibilities",
      },
    ],
    action: "Explore All Projects",
  },
  work: {
    heading: "Services",
    description:
      "At eGenHub, we offer solutions tailored to your brand in web design, SEO-GEO and social media management.",
    projects: [
      {
        title: "Web Design & Development",
        imageAlt: "Illustration of a web design and development project",
        description:
          "We design and build user-focused, high-performance websites tailored to each brand's needs.",
      },
      {
        title: "SEO-GEO",
        imageAlt: "SEO-GEO illustration showing visibility in search results and AI answers",
        description:
          "We help your website show up correctly in search engines and AI-generated answers through SEO and GEO work, and share the progress through reports.",
      },
      {
        title: "Social Media Management",
        imageAlt: "Illustration of a social media management project",
        description:
          "We develop and execute effective content strategies for brands across social media platforms.",
      },
      {
        title: "More in Digital",
        imageAlt: "",
        description:
          "Explore all our digital services in one place, including e-commerce setup, content production, ad management, photo and promotional film production, brand identity and brand consulting, alongside web design, SEO-GEO and social media.",
      },
    ],
    exploreProject: "Explore {title}",
    allServices: "Explore Services",
  },
  customers: {
    eyebrow: "SELECTED WORK",
    title: "Completed Projects",
    description: "Browse all the work developed by eGenHub.",
    cta: "Let's Work Together",
    logoAlt: "{name} logo",
    categories: {
      brandIdentity: "Brand Identity",
      socialMedia: "Social Media Management",
      website: "Website",
    },
  },
  testimonials: {
    eyebrow: "CLIENT TESTIMONIALS",
    title: "In the words of the people we work with.",
    listLabel: "Client testimonials",
    previous: "Previous testimonial",
    next: "Next testimonial",
  },
  faq: {
    eyebrow: "Frequently Asked Questions",
    title: "Let's clear up your questions.",
    description:
      "What you need to know about the process, scope and technical details before we start working together.",
    items: [
      {
        question: "How is the price of a website project determined?",
        answer:
          "We have ready-made website packages; their prices are listed on our packages page. For anything the packages don't cover, or for a more custom project, we price it individually based on the number of pages, design requirements, custom features, CMS integration and content needs. We first clarify your needs, then share the scope and cost transparently.",
      },
      {
        question: "How long does it take to complete a website?",
        answer:
          "For small and medium-sized corporate websites, a planning window of 2–4 weeks is typical. The number of pages, custom development, integrations and how ready the content is can change this timeline. We set the phases and the estimated delivery date together at the start of the project.",
      },
      {
        question: "How does the project process work?",
        answer:
          "We start with a discovery call to understand your brand, goals and needs. Then the scope and quote are finalised. In the design phase we build the visual structure, and after approval we move on to development. After final checks and performance and mobile compatibility testing, we launch and hand over the project.",
      },
      {
        question: "Which services do you offer?",
        answer:
          "We offer web design and development, e-commerce setup, SEO and GEO, social media management, content production, ad management, photo and promotional film production, brand identity, and brand consulting and strategy. You can find our full range of services on our services page. Depending on what your project needs, we can deliver these services individually or as one integrated digital solution.",
      },
      {
        question: "Which technologies and platforms do you use?",
        answer:
          "For custom web projects we mainly use Next.js, React and TypeScript. With HTML, CSS and JavaScript we build fast, accessible interfaces that adapt to every screen. CMS, analytics tools, third-party services and social media platforms are chosen according to the project's needs.",
      },
      {
        question: "When will I start seeing results?",
        answer:
          "That depends on the type of work and your goals. Once your website is live, your digital presence becomes accessible, while organic search visibility and traffic grow over time. For advertising, the first performance data can be tracked in the weeks after a campaign starts. Meaningful changes from SEO usually take longer. No specific ranking or sales result can be guaranteed for any kind of work.",
      },
    ],
  },
  websites: {
    hero: {
      eyebrow: "Web Design & Development",
      titleLines: ["Websites that", "move your business", "forward."],
      titleHighlight: "forward",
      titleEmphasis: "your business",
      description:
        "Website solutions tailored to your brand. Whether you need a quick start or a fully custom digital experience, let's build the right solution together.",
      imageAlt: "Layered web interfaces and digital design illustration",
    },
    benefits: [
      {
        title: "Fast Delivery",
        text: "We bring your project to life on schedule.",
      },
      {
        title: "Flexible Solutions",
        text: "Scalable packages that fit your needs.",
      },
      {
        title: "Long-Term Support",
        text: "We're still by your side after launch.",
      },
    ],
    packages: {
      eyebrow: "Packages",
      title: "Choose the solution that fits your needs.",
      featuredLabel: "Popular",
      featuresLabel: "What's included",
      action: "Get a quote",
      actionLabel: "Get a quote for {title}",
      items: [
        {
          label: "Quick start",
          title: "One Page Website",
          description:
            "An effective digital showcase that presents all your key information on a single, flowing page.",
          price: "7,000 ₺",
          priceNote: "+ VAT",
          features: [
            "Custom page design",
            "Single page with a section-based content structure",
            "Basic SEO settings",
            "Smooth transitions and animations",
          ],
        },
        {
          label: "Local businesses",
          title: "Local Business Website",
          description:
            "A simple, practical digital showcase for restaurants, hairdressers and businesses that display their products.",
          price: "11,000 ₺",
          priceNote: "+ VAT",
          features: [
            "Two pages: Presentation page + Showcase page",
            "QR menu or product and service catalog",
            "Basic SEO settings",
            "Appointment or reservation request form, or requests via WhatsApp",
            "Google Maps and a WhatsApp button",
          ],
        },
        {
          label: "Introduce your brand",
          title: "Business Website",
          description:
            "Present your brand, your services and your story with a professional website.",
          price: "15,000 ₺",
          priceNote: "+ VAT",
          features: [
            "Professional design",
            "Multi-page structure",
            "Basic SEO setup",
            "Blog infrastructure",
            "Content management panel (CMS) for your blog",
            "Content and image layout",
          ],
        },
        {
          label: "Remove the limits",
          title: "Advanced Website",
          description:
            "An original digital experience with an interface designed from scratch around your needs and brand identity.",
          price: "26,000 ₺",
          priceNote: "+ VAT",
          features: [
            "Original interface design",
            "Advanced animations",
            "Up to 11 pages",
            "Advanced SEO",
            "Blog infrastructure",
            "Content management panel (CMS) for your blog",
            "Custom functions and integrations",
            "Scalable infrastructure",
          ],
        },
        {
          label: "Online sales",
          title: "E-Commerce Website",
          description:
            "Showcase, manage and sell your products online.",
          price: "Project-based pricing",
          features: [
            "Advanced SEO",
            "Blog infrastructure",
            "Product and category management",
            "Cart and order system",
            "Payment system integration",
            "Shipping and delivery settings",
          ],
        },
      ],
    },
    included: {
      eyebrow: "Technical foundation",
      title: "Included in every package",
      items: [
        "Domain name consulting",
        "Hosting (first year)",
        "SSL certificate",
        "Mobile-friendly design",
        "Speed optimisation",
        "Google Analytics and Search Console setup",
        "Google Business Profile consulting",
        "KVKK and cookie notices",
        "Secure infrastructure and version backups",
        "Ongoing support for small changes",
      ],
      note: "Hosting is included for the first year; renewal in the following years is the customer's responsibility. The domain is registered in the customer's own name.",
    },
    contact: {
      eyebrow: "Let's get started",
      title: "Let's find the right solution for your project.",
      description:
        "Let's talk about your needs and choose the best website solution for your brand together.",
      action: "Get in touch",
    },
    faq: {
      eyebrow: "Website Packages",
      title: "Questions about our website packages.",
      description:
        "What you need to know about the packages, mobile-friendly design, basic SEO and support after launch.",
      items: [
        {
          question: "Which website packages do you offer?",
          answer:
            "We offer five website packages: One Page, Local Business, Business, Advanced and E-Commerce. Whether you need a quick start or a fully custom digital experience, let's find the right solution together.",
        },
        {
          question: "Are the websites mobile-friendly?",
          answer:
            "Yes. Mobile-friendly design is included in every package.",
        },
        {
          question: "Do the packages include SEO?",
          answer:
            "The One Page, Local Business and Business packages include basic SEO settings. The Advanced and E-Commerce packages include advanced SEO.",
        },
        {
          question: "Which package should I choose to sell online?",
          answer:
            "The E-Commerce Website package includes product and category management, a cart and order system, payment system integration, and shipping and delivery settings.",
        },
        {
          question: "Do you offer support after launch?",
          answer:
            "Yes. We offer long-term support and we're still by your side after launch.",
        },
      ],
    },
  },
  socialMedia: {
    hero: {
      eyebrow: "Social Media Management",
      titleLines: ["Make your brand", "visible on", "social media."],
      titleHighlight: "visible",
      titleEmphasis: "social media",
      description:
        "We manage strategy, content and the publishing plan for you. Post regularly and consistently in a voice that fits your brand.",
      imageAlt: "Illustration of social media accounts and a content feed",
    },
    benefits: [
      {
        title: "Content Plan",
        text: "A monthly content calendar built for your brand.",
      },
      {
        title: "Consistent Look",
        text: "One brand voice across every post.",
      },
      {
        title: "Regular Reporting",
        text: "Follow results through clear, simple reports.",
      },
    ],
    packages: {
      eyebrow: "Packages",
      title: "Choose the social media package that fits your brand.",
      featuredLabel: "Featured",
      featuresLabel: "What's included",
      action: "Get a quote",
      actionLabel: "Get a quote for the {title} package",
      note: "All packages are monthly. Reels are produced from raw footage you provide (editing, captions and music included); filming is not part of the package. Ad management is included in the Premium package; the ad budget is yours and is not part of the package.",
      items: [
        {
          label: "Monthly package",
          title: "Starter",
          description:
            "A core content package for brands that want to start posting regularly and consistently.",
          price: "9,000 ₺",
          priceNote: "+ VAT / month",
          features: [
            "6 posts",
            "1 reel",
            "5 stories",
            "Story highlight icon design",
            "Instagram profile optimization",
          ],
        },
        {
          label: "Monthly package",
          title: "Standard",
          description:
            "A balanced package for brands that want more frequent posts and a planned content flow.",
          price: "14,000 ₺",
          priceNote: "+ VAT / month",
          features: [
            "9 posts",
            "3 reels",
            "10 stories",
            "Content calendar",
            "Story highlight icon design",
            "Instagram profile optimization",
          ],
        },
        {
          label: "Monthly package",
          title: "Premium",
          description:
            "A comprehensive package for brands that want intensive content production, analysis and strategy support.",
          price: "19,000 ₺",
          priceNote: "+ VAT / month",
          features: [
            "12 posts",
            "5 reels",
            "15 stories",
            "Everything in Standard",
            "Monthly performance report and improvement suggestions",
            "Competitor and content analysis",
            "1 online strategy meeting per month",
            "Priority revisions",
            "Ad-ready visual set",
            "Ad management (ad budget is paid by the client)",
          ],
        },
      ],
    },
    process: {
      eyebrow: "Process",
      title: "How we manage social media",
      items: [
        {
          title: "Intro and brief",
          text: "We listen to your brand, audience and goals. We briefly review your profile and your competitors.",
        },
        {
          title: "First 7 days setup",
          text: "We optimize your Instagram profile and design your highlight story icons. Your account is ready for publishing.",
        },
        {
          title: "Content plan",
          text: "We prepare the monthly content calendar with its post, reels and story mix and share it with you.",
        },
        {
          title: "Production and approval",
          text: "We prepare the designs and edits. Reels are made from the raw footage you send. We submit everything for your approval before publishing, apply revisions and post on the planned days.",
        },
        {
          title: "Report and improvement",
          text: "In the monthly performance report we show what worked and share our recommendations for next month.",
        },
      ],
    },
    contact: {
      eyebrow: "Let's get started",
      title: "Let's choose the right social media package for your brand.",
      description:
        "Let's talk about your needs and decide on the package and content plan that fit your business together.",
      action: "Get in touch",
    },
    faq: {
      eyebrow: "Social Media Management",
      title: "Questions about our social media packages.",
      description:
        "What you need to know about the packages, pricing, content approval and how we work.",
      items: [
        {
          question: "Which platforms do you cover?",
          answer:
            "You can use the content we create on other platforms too if you wish. Profile optimization and highlight story icons are done for your Instagram account.",
        },
        {
          question: "What is the difference between the packages?",
          answer:
            "All packages are monthly and are chosen according to the size of your business and your content needs. Starter (6 posts, 1 reels, 5 stories) suits small businesses that want a tidy, regular social media presence. Standard (9 posts, 3 reels, 10 stories) suits growing businesses that want to post more often with a content calendar. Premium (12 posts, 5 reels, 15 stories) is for businesses with heavy content needs that also want performance tracking, analysis and ad support.",
        },
        {
          question: "What do I need to provide for reels?",
          answer:
            "Reels are made from the raw footage you send us. We handle editing, subtitles and music; filming is not included in the packages. We work remotely.",
        },
        {
          question: "Do I approve the content before it is published?",
          answer:
            "Yes. All content is submitted for your approval before publishing, requested revisions are applied and the content is posted on the planned days. Revisions are prioritized in the Premium package.",
        },
        {
          question: "Is ad management included?",
          answer:
            "Yes, ad management is included in the Premium package. The ad budget is yours and is not part of the package; Starter and Standard do not include ad management.",
        },
        {
          question: "How do I get started?",
          answer:
            "Fill in the form on our contact page or use the get a quote button on the package cards. The process starts with an intro and brief, and your account is prepared for publishing within the first 7 days.",
        },
      ],
    },
  },
  seoGeo: {
    hero: {
      eyebrow: "SEO and GEO Packages",
      titleLines: ["Your brand,", "described right in", "search and AI answers."],
      titleHighlight: "right",
      titleEmphasis: "search and AI answers",
      description:
        "We prepare your website for search engines and AI-generated answers, and share the work we do through reports. Choose the package that fits your needs.",
      imageAlt:
        "Illustration of a search bar, a map pin, business reviews and a growth chart",
    },
    intro: {
      eyebrow: "In short",
      title: "What are SEO and GEO?",
      text: "SEO is the set of work that makes your website findable and understandable in search engines such as Google. GEO is about preparing your content clearly, in a structured and trustworthy way, so your brand is described accurately and consistently in AI-powered answers. Together, they help both searchers and AI tools understand you correctly.",
    },
    packages: {
      eyebrow: "Packages",
      title: "Choose the SEO and GEO package that fits your business.",
      featuredLabel: "Popular",
      featuresLabel: "What's included",
      action: "Get a quote",
      actionLabel: "Get a quote for {title}",
      note: "VAT is added to all prices. We recommend at least 3 months of work on monthly packages. Work is based on the tasks we complete and the reports we share; no guarantee is given for search rankings or for appearing in AI answers.",
      items: [
        {
          label: "One-time package",
          title: "Starter",
          description:
            "For businesses that want their technical and core SEO foundation set up once.",
          price: "6,000 ₺",
          priceNote: "+ VAT · one-time",
          features: [
            "Technical SEO audit and fixes",
            "Title, meta description and h1 structure",
            "Sitemap and robots setup",
            "Speed and mobile check",
            "Structured data setup",
            "Google Search Console and Analytics setup",
            "Google Business Profile optimization",
            "Short status report",
          ],
        },
        {
          label: "Monthly package",
          title: "Growth",
          description:
            "For businesses that want to build visibility step by step with regular content and GEO work.",
          price: "4,500 ₺",
          priceNote: "+ VAT / month",
          features: [
            "Starter scope +",
            "4 SEO-friendly blog posts per month",
            "GEO optimization for up to 3 core pages (such as home, about and contact)",
            "Local SEO and review management recommendations",
            "Updates to existing content",
            "Internal linking structure",
            "Monthly report",
          ],
        },
        {
          label: "Monthly package",
          title: "Breakthrough",
          description:
            "For businesses in competitive markets that want deeper content and a stronger strategy.",
          price: "8,000 ₺",
          priceNote: "+ VAT / month",
          features: [
            "Growth scope +",
            "8 blog posts per month",
            "Advanced strategy",
            "New pages and added content depth when needed (up to 2 new pages per month)",
            "Topic cluster strategy",
            "Competitor gap analysis",
            "Conversion-focused page improvements",
            "Broad GEO for up to 10 pages with short answer and FAQ blocks",
            "Monthly strategy meeting",
          ],
        },
        {
          label: "Monthly package",
          title: "Comprehensive",
          description:
            "For businesses that want site-wide work, brand tracking and reputation support.",
          price: "13,000 ₺",
          priceNote: "+ VAT / month",
          features: [
            "Breakthrough scope +",
            "12 blog posts per month",
            "Site-wide GEO optimization",
            "Brand visibility tracking in AI search",
            "Reputation and off-site work (directory and profile listings, review flow, guest post suggestions)",
            "Multilingual SEO",
            "Monthly strategy meeting",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Let's get started",
      title: "Let's choose the right SEO and GEO package for your brand.",
      description:
        "Let's talk about the current state of your website and decide on the package and work plan that fit your needs together.",
      action: "Get in touch",
    },
    faq: {
      eyebrow: "SEO and GEO",
      title: "Questions about our SEO and GEO packages.",
      description:
        "What you need to know about scope, timing, the approval process and contract terms.",
      items: [
        {
          question: "What is the difference between SEO and GEO?",
          answer:
            "SEO is the technical, content and link work that makes your site findable in search engines such as Google. GEO is about preparing the same content clearly, in a structured and trustworthy way, so AI-powered answer tools can give accurate and consistent information about your brand. The two complement each other; a solid SEO foundation also makes GEO work easier.",
        },
        {
          question: "How long does it take to see the effect of the work?",
          answer:
            "It depends on the current state of your site, the competition in your sector and how quickly content goes live. Technical fixes are completed quickly, but search engines usually take weeks or months to evaluate content. That is why we recommend at least 3 months of work on monthly packages.",
        },
        {
          question: "Do you guarantee rankings or appearing in AI answers?",
          answer:
            "No. Search rankings and AI answers are controlled by search engines and AI tools, so we do not guarantee rankings, traffic or appearing in AI answers. We openly share the work we do and the indicators we track through reports.",
        },
        {
          question: "Who approves the blog posts?",
          answer:
            "Posts are submitted for your approval before publishing. We agree on topics together, share drafts with you, apply the revisions you ask for and publish after your approval. We confirm business-specific details with you to keep the content accurate.",
        },
        {
          question: "Can I switch between packages, and what is the contract term?",
          answer:
            "If your needs change, switching packages can be discussed and is planned at the start of a work period. We recommend at least 3 months of work on monthly packages; the contract term and conditions are clarified at the quote stage.",
        },
      ],
    },
  },
  faqPage: {
    hero: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      description:
        "Answers about our process, packages and the way we work.",
    },
    navLabel: "Question categories",
    categories: {
      egenhub: "eGenHub",
      services: "Services",
      websites: "Website",
      socialMedia: "Social Media",
      seoGeo: "SEO-GEO",
      about: "About Us",
      contact: "Contact",
    },
  },
  packagesPage: {
    faq: {
      eyebrow: "Packages",
      title: "Questions about our packages.",
      description:
        "What to know about choosing a package, scope and custom quotes.",
      items: [
        {
          question: "How many package groups do you offer, and what are they?",
          answer:
            "We have three package groups: Website, Social Media Management, and SEO and GEO. Each group's own page lists several package options and their prices.",
        },
        {
          question: "How should I choose between the packages?",
          answer:
            "It depends on your priority: a new website, regular social media management, or visibility in search engines and AI tools? You can review the scope on each package page, and if you're not sure, get in touch and we'll help you choose the right one together.",
        },
        {
          question: "Can I combine packages into one integrated solution?",
          answer:
            "Yes. You can take website, social media management and SEO-GEO packages on their own or combine them; we build an integrated solution based on your brand's needs.",
        },
        {
          question: "What's included in the price?",
          answer:
            "Each package's scope is listed in detail on its own page (Website, Social Media, SEO and GEO). Website packages, for example, include technical essentials like hosting, an SSL certificate, mobile-friendly design and basic SEO; social media packages are monthly and include a set number of posts, reels and stories.",
        },
        {
          question: "Can I get a custom quote outside the packages?",
          answer:
            "Yes. If you have a custom project, let's talk; we'll scope it out together and prepare a quote tailored to you.",
        },
      ],
    },
  },
  about: {
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "What people ask about eGenHub",
      description:
        "Short answers to the most common questions about our agency and how we work.",
      items: [
        {
          question: "Who is eGenHub and what do we do?",
          answer:
            "eGenHub is a digital agency that brings experience gained at multinational companies to Türkiye. We offer web design, social media, SEO and maps solutions under one strategy.",
        },
        {
          question: "How does your international experience benefit my business?",
          answer:
            "We worked in teams supporting America, Europe, Peru, Egypt and the Philippines in many languages. We turn that experience into a strategy that reads customer behavior accurately.",
        },
        {
          question: "Which industries do you work with?",
          answer:
            "We have experience in more than 20 industries and more than 150 projects. Every business needs something different, so we shape the solution around your industry and goals.",
        },
        {
          question: "What does integrated digital solution mean?",
          answer:
            "It means connecting your business to the digital world as a whole instead of strengthening only one side of it. When your website, SEO, social media and maps tell the same message, your business is both found and remembered.",
        },
        {
          question: "What sets eGenHub apart from other agencies?",
          answer:
            "We start with customer behavior, work with an expert team and base our work on data, not assumptions. We also build the solution on a path that fits your business's time and budget.",
        },
      ],
    },
    cta: {
      eyebrow: "Let's start together",
      title: "Let's bring experience to your brand's digital growth.",
      description:
        "Let's talk about your needs and plan an integrated digital strategy that fits your business.",
      action: "Get in touch",
    },
    vision: {
      eyebrow: "Vision and Mission",
      items: [
        {
          label: "Our Vision",
          lead: [
            {
              text: "To bring the world's experience to the digital growth of businesses of every size.",
            },
          ],
          text: "We want to bring experience to every business, not only to big brands.",
        },
        {
          label: "Our Mission",
          lead: [
            {
              text: "We build and grow the digital presence of businesses of every size with an ",
            },
            { text: "integrated strategy", tone: "highlight" },
            { text: "." },
          ],
          text: "Looking good on Instagram is not enough. When SEO, social media and maps tell the same message, a business is truly found and remembered.",
        },
      ],
    },
    why: {
      eyebrow: "Why Us",
      lead: "Our difference is that we work in the field.",
      items: [
        {
          title: "Customer Behavior Focus",
          text: "We start the process by reaching real customers' behavior.",
        },
        {
          title: "Expert Team",
          text: "Experienced developers, marketers, designers and graphic artists.",
        },
        {
          title: "Data-Driven Growth",
          text: "We base our work on data, not assumptions.",
        },
        {
          title: "Tailored Solutions",
          text: "We spend valuable time and budget on a path that fits your business.",
        },
      ],
    },
    who: {
      eyebrow: "Who We Are",
      lead: "We bring the world's riches to Türkiye.",
      paragraphs: [
        "We have brought our work with teams supporting America, Europe, Peru, Egypt and the Philippines in English, Turkish, French, German, Italian and Arabic to Türkiye.",
        "We still support different regions of the world with our multicultural services.",
      ],
      founder: {
        quote:
          "For a business to deliver its values to its customers, it must first internalize the business, then live the customer's life. Only then can we design successful campaigns with the right approach.",
        initials: "LO",
        name: "A. Leo OLSEN",
        role: "Founder",
      },
    },
    hero: {
      eyebrow: "About Us",
      titleParts: [
        { text: "We" },
        { text: "turn", tone: "emphasis" },
        { text: "multinational experience into" },
        { text: "growth.", tone: "highlight" },
      ],
      description:
        "We combine the experience we gained at multinational companies with a digital strategy built around your brand's goals. From web design to social media, we deliver every solution under one roof.",
      primaryAction: "Get in Touch",
      secondaryAction: "Our Services",
      imageAlt:
        "Illustration of the path to a goal and growth: a target, a rising chart and a flag",
      statsLabel: "eGenHub in numbers",
      stats: [
        { value: "150+", label: "Projects Delivered" },
        { value: "20+", label: "Industries" },
        { value: "360°", label: "Digital Solutions" },
      ],
    },
  },
  services: {
    hero: {
      eyebrow: "Services",
      titleLines: ["Digital services", "that grow your brand,", "in one team."],
      titleHighlight: "grow",
      titleEmphasis: "your brand",
      description:
        "From websites to marketplace stores, from SEO to social media, from production to brand strategy, we plan and manage your brand's digital needs with one team.",
      indexLabel: "Service list",
      scrollPrevious: "Previous services",
      scrollNext: "Next services",
    },
    benefits: [
      {
        title: "One Team",
        text: "Strategy, design and technology under one roof.",
      },
      {
        title: "Brand-Specific",
        text: "Every project is shaped around your brand's goals.",
      },
      {
        title: "Integrated Process",
        text: "Services can be planned separately or together.",
      },
    ],
    list: {
      eyebrow: "What we do",
      title: "Choose the service you need.",
      description:
        "Take any of our nine service areas on its own, or combine them into an integrated digital solution.",
      featuresLabel: "Included",
      action: "Get a quote",
      actionLabel: "Get a quote for {title}",
      packagesAction: "Explore packages",
      packagesActionLabel: "Explore {title} packages",
      imageAlt: "Illustration of the {title} service",
      items: [
        {
          slug: "web-design",
          label: "Web",
          title: "Web Design and Development",
          shortTitle: "Web Design",
          description:
            "We design and build fast, mobile-friendly, search-ready websites tailored to your brand.",
          features: [
            "User-focused interface design",
            "Mobile-friendly, fast foundation",
            "Content management panel",
            "Basic SEO setup",
          ],
        },
        {
          slug: "social-media",
          label: "Community",
          title: "Social Media Management",
          shortTitle: "Social Media",
          description:
            "We manage your brand's social media accounts with a clear strategy, a content plan and regular posting.",
          features: [
            "Platform-specific content strategy",
            "Monthly content calendar",
            "Posting and account management",
            "Performance reporting",
          ],
        },
        {
          slug: "e-commerce",
          label: "Online sales",
          title: "E-Commerce Setup",
          shortTitle: "E-Commerce",
          description:
            "We build your own online store and open and manage your stores on marketplaces such as n11, Hepsiburada, Trendyol, PTTAVM and Pazarama.",
          features: [
            "E-commerce website setup",
            "Marketplace store opening",
            "Product listings and content",
            "Store management and tracking",
          ],
        },
        {
          slug: "seo-geo",
          label: "Visibility",
          title: "SEO and GEO",
          shortTitle: "SEO and GEO",
          description:
            "We make your site more visible and easier to understand in search engines and AI-powered search results.",
          features: [
            "Technical SEO audit and fixes",
            "Keyword and content plan",
            "Structured data",
            "Content structure for AI search",
          ],
        },
        {
          slug: "content-production",
          label: "Content",
          title: "Content Production",
          shortTitle: "Content",
          description:
            "We create copy, graphics and social media designs that match your brand's voice.",
          features: [
            "Web and social media copy",
            "Graphic design",
            "Social media post designs",
            "On-brand content",
          ],
        },
        {
          slug: "advertising",
          label: "Advertising",
          title: "Ad Management",
          shortTitle: "Advertising",
          description:
            "We set up, monitor and improve social media ads and Google Ads campaigns around your goals.",
          features: [
            "Social media advertising",
            "Google Ads campaigns",
            "Audience and budget planning",
            "Campaign tracking and reporting",
          ],
        },
        {
          slug: "photo-video",
          label: "Production",
          title: "Photo and Promotional Film Production",
          shortTitle: "Photo and Video",
          description:
            "We produce visual content from product, venue and brand shoots to drone footage and fully edited promotional films.",
          features: [
            "Product and venue photography",
            "Promotional film shooting",
            "Drone footage",
            "Editing and post-production",
          ],
        },
        {
          slug: "brand-identity",
          label: "Identity",
          title: "Brand Identity",
          shortTitle: "Brand Identity",
          description:
            "From logo to corporate identity, we design the visual system that keeps your brand consistent and recognisable everywhere.",
          features: [
            "Logo design",
            "Colour and typography system",
            "Corporate identity applications",
            "Brand guidelines",
          ],
        },
        {
          slug: "brand-strategy",
          label: "Strategy",
          title: "Brand Consulting and Strategy",
          shortTitle: "Brand Strategy",
          description:
            "We clarify your brand's position, audience and tone of voice, and map out your digital roadmap together.",
          features: [
            "Brand and market analysis",
            "Positioning and target audience",
            "Tone of voice and messaging",
            "Digital roadmap",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Let's get started",
      title: "Let's choose the right services for your brand together.",
      description:
        "Tell us what you need and we'll plan which services will contribute most to your brand.",
      action: "Get in touch",
    },
    faq: {
      eyebrow: "Services",
      title: "Questions about our services.",
      description:
        "What to know about scope, marketplaces, SEO and GEO, production and pricing.",
      items: [
        {
          question: "Which services do you offer?",
          answer:
            "We offer web design and development, e-commerce setup, SEO and GEO, social media management, content production, ad management, photo and promotional film production, brand identity, and brand consulting and strategy.",
        },
        {
          question: "Can I hire you for a single service?",
          answer:
            "Yes. You can take any service on its own or combine several into an integrated digital solution. We define the scope together based on your needs.",
        },
        {
          question: "Which marketplaces do you set up stores on?",
          answer:
            "We set up and manage stores on marketplaces such as n11, Hepsiburada, Trendyol, PTTAVM and Pazarama. If you like, we can also build your own online store and plan it together with your marketplace stores.",
        },
        {
          question: "What is the difference between SEO and GEO?",
          answer:
            "SEO aims to make your site more visible in search engines such as Google. GEO focuses on helping AI-powered search and assistants understand your content correctly and cite it as a source. We plan both together; no specific ranking can be guaranteed in any search engine or AI tool.",
        },
        {
          question: "Do photo and video shoots include drone footage and editing?",
          answer:
            "Drone footage and editing can be added to the shoot when needed. Drone shoots are planned in line with the permit requirements of the location.",
        },
        {
          question: "How is pricing determined?",
          answer:
            "Every brand's needs are different, so we price each scope individually. We prepare a quote based on the selected services, workload and continuity, and share the scope and cost transparently.",
        },
      ],
    },
  },
  contact: {
    hero: {
      eyebrow: "Contact",
      titleLines: ["Start with an idea,", "we will build the rest together."],
      titleHighlight: "together",
      titleEmphasis: "idea",
      description:
        "Share what you have in mind for your brand, website or next campaign. Fill in the form, call us or message us on WhatsApp, and let's find the right path for your needs together.",
    },
    info: {
      eyebrow: "Reach us",
      title: "Contact details",
      description: "Reach us through whichever channel suits you best.",
      addressLabel: "Address",
      phoneLabel: "Phone",
      emailLabel: "Email",
      addressNote: "Visits are by appointment only.",
      copyLabel: "Copy {label}",
      copied: "{label} copied to clipboard",
      whatsapp: {
        eyebrow: "Quick contact",
        title: "Message us on WhatsApp",
        text: "Got a quick question? Send your message straight to us on WhatsApp.",
        action: "Start a WhatsApp chat",
        actionLabel: "Start a WhatsApp chat, opens in a new tab",
        message: "Hello eGenHub, I am reaching out from your website.",
      },
    },
    form: {
      eyebrow: "Request form",
      title: "Send your request",
      description:
        "Anyone can request an online meeting, and visits are for İzmir only. Tell us your preferred day and we will settle the exact time together. You can also leave a short quote request for pricing.",
      channel: {
        legend: "What would you like?",
        intro:
          "Anyone can request an online meeting. Visits are for İzmir only. Use Get a Quote for pricing.",
        visit: {
          title: "Request a Visit",
          description: "İzmir only. We will visit you.",
          info: "İzmir only: you do not need to come to our office, we come to you.",
        },
        online: {
          title: "Request an Online Meeting",
          description: "Open to everyone. Google Meet, phone or WhatsApp.",
          info: "From anywhere: we meet on Google Meet, by phone or on WhatsApp.",
        },
        quote: {
          title: "Get a Quote",
          description: "Ask for a price quote with a short form.",
          info: "Leave your message and we will get back to you with a quote.",
        },
      },
      visit: {
        legend: "Visit details",
        districtLabel: "District",
        districtPlaceholder: "Select a district",
        addressLabel: "Address note",
        addressPlaceholder: "Neighbourhood, street or business name",
        addressHint: "We will confirm the exact address when we speak.",
      },
      online: {
        legend: "Meeting platform",
        platforms: {
          meet: "Google Meet",
          phone: "Phone",
          whatsapp: "WhatsApp",
        },
      },
      schedule: {
        legend: "Your preferred time",
        dateLabel: "Preferred day",
        dateHint: "Past dates cannot be selected.",
        periodLegend: "Time of day",
        periods: { morning: "Morning", noon: "Midday", evening: "Evening" },
        note: "We will confirm the exact time by getting back to you by email or phone.",
      },
      quote: {
        serviceLabel: "Service you are interested in",
        servicePlaceholder: "Select a service",
        services: {
          other: "Other",
        },
        noteLabel: "Your message",
        notePlaceholder: "Describe what you need in a sentence or two.",
        noteHint: "Optional, up to {max} characters.",
        successText: "We have received your request. We will get back to you with a quote by email or phone.",
      },
      detailsLegend: "Your details and message",
      fields: {
        name: { label: "Full name", placeholder: "Your first and last name" },
        phone: {
          label: "Phone",
          placeholder: "+90 5xx xxx xx xx",
          hint: "You can use a Turkish or international format.",
        },
        email: { label: "Email", placeholder: "name@company.com" },
        business: { label: "Business name", placeholder: "Your company or brand name" },
        sector: { label: "Industry", placeholder: "For example tourism, health, e-commerce" },
        message: {
          label: "Your message",
          placeholder:
            "Briefly tell us about your project, your goals and what you would like to discuss.",
          hint: "At least {min} and at most {max} characters.",
          counter: "{count} / {max}",
        },
      },
      optional: "Optional",
      consent: {
        label:
          "I give my explicit consent to the processing of my personal data under KVKK in order to respond to my request.",
        summaryTitle: "Privacy notice summary",
        summary:
          "The name, phone, email, business name, industry, district, address note, preferred day and message you share in the form are processed under Law No. 6698 on the Protection of Personal Data only to review your request and get in touch with you. They are not used for any other purpose. For your rights under Article 11 of the Law, write to {email}.",
        linkLabel: "Read the privacy policy",
      },
      honeypot: "Leave this field empty",
      submit: "Send request",
      sending: "Sending",
      errors: {
        required: "This field is required.",
        channel: "Choose either a visit or an online meeting.",
        district: "Select a district from the list.",
        platform: "Select a meeting platform.",
        service: "Select a service from the list.",
        date: "Select a valid date.",
        datePast: "Past dates cannot be selected.",
        dateFar: "Please choose a nearer date.",
        period: "Select a time of day from the list.",
        name: "Please enter your first and last name.",
        phone: "Enter a valid phone number, for example +90 532 123 45 67.",
        email: "Enter a valid email address, for example name@company.com.",
        messageShort: "Your message must be at least {min} characters.",
        messageLong: "Your message can be at most {max} characters.",
        tooLong: "This field is too long.",
        consent: "Explicit consent is required to send the form.",
        server:
          "Your request could not be sent right now. Your entries are kept, please try again shortly.",
        rateLimited:
          "Too many attempts in a short time. Please try again in a few minutes.",
        invalid: "The form could not be sent. Please check the fields and try again.",
        unavailable:
          "The form is unavailable right now. Please call us or send an email.",
      },
      success: {
        title: "Your request has reached us, thank you",
        text: "We will confirm the exact time and get back to you by email or phone.",
        again: "Send a new request",
      },
    },
    faq: {
      eyebrow: "Contact",
      title: "Questions about getting in touch.",
      description:
        "What you need to know about reaching us and how the form works.",
      items: [
        {
          question: "How can I reach you?",
          answer:
            "You can fill in the form on this page, call {phone}, message the same number on WhatsApp or send an email to {email}.",
        },
        {
          question: "Where is your office?",
          answer:
            "Our office is at {address}. Visits are by appointment only; if you are in İzmir you can request a visit through the form.",
        },
        {
          question: "What information do I need to share in the form?",
          answer:
            "The type of request, your full name, phone, email, business name and industry are enough. For a quote we also ask for the service and an optional message, for a meeting a message and your preferred day. You choose a district for a visit or a platform for an online meeting; your preferred day and time of day are optional.",
        },
        {
          question: "Should I request a visit or an online meeting?",
          answer:
            "Anyone, in or outside İzmir, can request an online meeting and we will meet on Google Meet, by phone or on WhatsApp. Visits are for İzmir only; if you choose a visit, just select your district. If you only want pricing, choose Get a Quote and fill in a short form.",
        },
        {
          question: "How is the meeting time set?",
          answer:
            "In the form you pick your preferred day and a morning, midday or evening time of day. We confirm the exact time by getting back to you by email or phone.",
        },
        {
          question: "How is the information I share used?",
          answer:
            "Based on the explicit consent you give under KVKK, your information is used only to review your request and get in touch with you.",
        },
      ],
    },
  },
  notFound: {
    eyebrow: "Error 404",
    title: "We couldn’t find this page",
    description:
      "The page may have moved, been renamed or never existed. You can head back to the homepage or get in touch with us.",
    home: "Back to homepage",
    contact: "Contact",
    metaTitle: "Page not found | eGenHub",
  },
};
