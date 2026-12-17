import type { Service } from "./services";

/** English texts for each service. Icons, stack and references come from services.tsx. */
export type ServiceTextEn = Omit<Service, "slug" | "Icon" | "offerings" | "stack" | "references"> & {
  /** Same order as the German offerings, so the icons line up. */
  offerings: { title: string; text: string }[];
};

export const servicesEn: Record<string, ServiceTextEn> = {
  web: {
    title: "Web Development",
    description: "Custom web applications and websites that are fast, scalable and easy to use.",
    category: "Development",
    features: ["Headless CMS", "E-commerce solutions", "Progressive Web Apps (PWA)", "Performance optimisation"],
    intro: {
      heading: "Websites that load fast and that you can update yourself",
      paragraphs: [
        "We build websites and web apps with Next.js and modern, serverless architectures. The result loads in a fraction of a second, ranks well on Google and grows along with your business.",
        "We start from your everyday work: you update content such as opening hours, offers or news yourself in a simple admin area – no technical knowledge needed and no need to call an agency for every change.",
      ],
    },
    outcomes: [
      "Fast loading times and good Core Web Vitals",
      "Update content yourself, without code",
      "Looks right on phones, tablets and desktops",
      "Built to be accessible and search-engine friendly",
    ],
    offerings: [
      { title: "Business websites", text: "Individually designed websites instead of template builders – matching your brand and your goals." },
      { title: "Web apps & portals", text: "Booking tools, customer portals, dashboards: applications that simplify processes and run right in the browser." },
      { title: "CMS & admin areas", text: "A headless CMS or a lean, tailor-made admin – so simple that your team actually uses it." },
      { title: "E-commerce", text: "Shops and checkout flows with secure payment providers, from a small product range to a full catalogue." },
      { title: "Performance & SEO", text: "We measure where your existing site loses time and visitors, and fix it in a targeted way." },
      { title: "Accessibility", text: "Easy to read, usable by keyboard and with screen readers – with the German Accessibility Act in mind." },
    ],
    useCases: [
      { title: "A new website for a local business", text: "A café, a practice, a craft business: clear information, live opening status and content the team changes itself." },
      { title: "Relaunching an outdated site", text: "Slow WordPress site or a site builder at its limit? We move your content over and build a fast, maintainable foundation." },
      { title: "Internal tools and web apps", text: "Forms, reports and spreadsheets become a web app that actually reflects how you work." },
    ],
    process: [
      { title: "Clarify requirements", text: "Goals, audience, content and features – captured briefly and concretely." },
      { title: "Clickable prototype", text: "Instead of static mock-ups you see an early version that feels like the finished site." },
      { title: "Development", text: "Built in short iterations with regular previews you can try out." },
      { title: "Launch & support", text: "Go-live, an introduction to the admin area and ongoing maintenance if you like." },
    ],
    aiNote:
      "AI coding assistants take over routine code, tests and first reviews. That leaves more time for design, details and quality assurance – and we check every line ourselves.",
    faq: [
      { q: "How much does a website cost?", a: "That depends on the scope. A compact business website costs much less than a web app with user accounts. After a free initial call you get a transparent fixed-price quote." },
      { q: "How long does it take?", a: "Smaller websites are often online within a few weeks. Larger applications are planned in stages so that first parts can be used early." },
      { q: "Can I change content myself later?", a: "Yes. On request, every website gets an admin area where you edit texts, images and dates without any coding skills." },
      { q: "Do you also take care of hosting and maintenance?", a: "Yes. We set up hosting, domain and SSL and, if you like, look after updates, backups and small changes." },
    ],
  },
  branding: {
    title: "Branding & Design",
    description: "Distinctive brand identities and digital design that tell your story and stay in people's minds.",
    category: "Design",
    features: ["Corporate identity", "UI/UX design", "Design systems", "Logo development"],
    intro: {
      heading: "A look that feels like you – not like a template",
      paragraphs: [
        "Your brand is more than a logo. We develop a consistent overall picture of colours, typography, imagery and tone of voice that carries your values and sets you apart from competitors.",
        "Because we also develop, we design digital-first: every element works on screens, on small displays and with sufficient contrast – and is captured in a design system that makes later work easier.",
      ],
    },
    outcomes: [
      "A recognisable, consistent appearance",
      "Logo and colours in every format you need",
      "Design rules everyone can follow",
      "Interfaces that are intuitive to use",
    ],
    offerings: [
      { title: "Logo & wordmark", text: "A distinctive mark with variants for website, social media, print and favicon." },
      { title: "Colours & imagery", text: "A colour palette with checked contrast and an image style that fits your attitude." },
      { title: "Typography", text: "Typefaces that are readable, have character and load reliably on every device." },
      { title: "Design systems", text: "Components, spacing and rules as a library – for consistent results, even as the team grows." },
      { title: "UI/UX design", text: "Well thought-out user journeys for websites and apps, tested with clickable prototypes." },
      { title: "Brand guidelines", text: "A compact handbook so that printers, agencies and your team use your brand correctly." },
    ],
    useCases: [
      { title: "New business", text: "From the name and logo to the first website: a presence that looks professional from day one." },
      { title: "Refreshing an existing brand", text: "We keep what people recognise and modernise what has aged." },
      { title: "Design for a digital product", text: "Interfaces for web apps and portals that are built around your users rather than around features." },
    ],
    process: [
      { title: "Brand core", text: "A workshop on values, audience and positioning – what should people think of you?" },
      { title: "Directions", text: "Two to three clearly different design approaches to choose from." },
      { title: "Refinement", text: "The chosen direction is refined and applied to real use cases." },
      { title: "Handover", text: "All files, guidelines and, if needed, the design system for development." },
    ],
    aiNote:
      "AI helps us with research, mood boards and quick variations in the ideas phase. Logo, typography and design are crafted by hand – so your brand stays original and legally sound.",
    faq: [
      { q: "Do I need a complete corporate design right away?", a: "Not necessarily. A logo, colours and typefaces are often enough to start. They can later be expanded into a full design system." },
      { q: "How many drafts will I get?", a: "At the start we show two to three clearly different directions and refine the chosen one together with you. Revision rounds are defined in the quote." },
      { q: "Do I get all rights and files?", a: "Yes. When the project is finished you receive all files in common formats as well as the usage rights for your brand." },
      { q: "Can you also build the design?", a: "That is exactly our advantage: design and development come from one team, without friction at the handover." },
    ],
  },
  "3d-ar": {
    title: "3D & AR Development",
    description: "Immersive 3D visualisations and augmented reality applications that extend the limits of reality.",
    category: "Innovation",
    features: ["Interactive 3D models", "Web-based AR experiences", "Product configurators", "Virtual showrooms"],
    intro: {
      heading: "3D and augmented reality – right in the browser, no app needed",
      paragraphs: [
        "With Three.js, WebGL and WebXR we bring products, spaces and ideas into the third dimension. Visitors rotate a model with their finger, look at it from every side or place it in their own living room with augmented reality.",
        "The key point: everything runs in the browser. Nobody has to install an app – a QR code or link is enough. That lowers the barrier enormously, for customers as well as for schools or public participation projects.",
      ],
    },
    outcomes: [
      "Let people experience products before they buy",
      "AR on iOS and Android without downloading an app",
      "Optimised models with short loading times",
      "Integration into existing websites and shops",
    ],
    offerings: [
      { title: "Interactive 3D viewers", text: "Models to rotate, zoom and explore – with hotspots for details and explanations." },
      { title: "Web AR experiences", text: "Place objects in the real world with a smartphone, launched via a link or QR code." },
      { title: "Product configurators", text: "Switch colours, materials and variants live on the 3D model – connected to an enquiry or the shopping cart." },
      { title: "Virtual showrooms", text: "Spaces and exhibitions people can walk through online – open around the clock." },
      { title: "3D preparation", text: "We optimise CAD data, scans or existing models so they display quickly on the web." },
      { title: "Education & participation", text: "Learning and participation apps that make abstract content tangible." },
    ],
    useCases: [
      { title: "Furniture, machines, products", text: "Customers see how big a product really is and how it looks in their own space – fewer questions and returns." },
      { title: "Planning and public participation", text: "Ideas for playgrounds, squares or buildings become visible on site with AR and understandable for everyone." },
      { title: "Teaching and training", text: "3D models with explanations and tasks – on PC, tablet and phone, without special hardware." },
    ],
    process: [
      { title: "Idea & feasibility", text: "What should people experience, on which devices, and which 3D data already exists?" },
      { title: "Models & prototype", text: "Preparing the models and a first prototype to try on your own phone." },
      { title: "Development", text: "Interaction, interface and connection to your website, shop or database." },
      { title: "Testing & launch", text: "Tests on common devices, optimised loading times and release." },
    ],
    aiNote:
      "AI supports us in structuring concepts, in the data model and in quick prototypes. That way we can test early whether an AR idea works in real use.",
    faq: [
      { q: "Do my customers need an app?", a: "No. Our 3D and AR applications run in the browser. On current iPhones and Android devices, AR starts with a single tap." },
      { q: "We don't have any 3D models. Is that a problem?", a: "No. We can convert existing CAD data, have models created or use suitable libraries." },
      { q: "How heavy are the pages? Do they load slowly?", a: "We compress models and textures and only load them when they are needed. The rest of the page stays fast." },
      { q: "Does it work on older devices?", a: "The 3D viewer runs on almost all devices. Where AR isn't supported, we automatically show the regular 3D view." },
    ],
  },
  ki: {
    title: "AI Solutions",
    description: "Intelligent automation and data-driven insights through tailor-made AI integrations.",
    category: "Innovation",
    features: ["Chatbots & virtual assistants", "Automated processes", "Data analysis & forecasts", "LLM integration"],
    intro: {
      heading: "AI that takes real work off your plate – not just impresses",
      paragraphs: [
        "Large language models can now answer enquiries, summarise documents, structure data and draft texts. Together with you, we find out where this genuinely saves time in your day-to-day work and build exactly the right solution for it.",
        "We stay pragmatic: we start with a clearly defined use case, measure the result and only then expand. Data protection and the question of which data goes to which provider are settled from the start.",
      ],
    },
    outcomes: [
      "Less routine work for your team",
      "Answers for customers around the clock",
      "Solutions that work with your own data",
      "Transparency about where data flows",
    ],
    offerings: [
      { title: "Chatbots & assistants", text: "An assistant on your website that answers questions about offers, prices or processes – in your tone of voice." },
      { title: "Knowledge bases (RAG)", text: "AI that looks things up in your own documents, manuals and FAQs and answers with sources." },
      { title: "Process automation", text: "Sorting emails, evaluating forms, transferring data: recurring tasks run automatically." },
      { title: "LLM integration", text: "Securely integrating language models such as GPT, Claude, Gemini or open-source models into your software." },
      { title: "Data analysis", text: "Evaluations and summaries of surveys, feedback or sales data – presented clearly." },
      { title: "Consulting & data protection", text: "Which tools make sense, which data may go where? We create clarity before you invest." },
    ],
    useCases: [
      { title: "Website assistant for customer questions", text: "Frequent questions about services, opening hours or prices are answered instantly – complex requests go to the team." },
      { title: "Internal knowledge search", text: "Employees ask in plain language and find the answer in manuals, contracts or minutes." },
      { title: "Automatic evaluation of submissions", text: "Ideas, enquiries or feedback are summarised, categorised and presented clearly." },
    ],
    process: [
      { title: "Find the use case", text: "Together we identify tasks where AI measurably saves time or money." },
      { title: "Proof of concept", text: "A quick prototype with real sample data shows how well the solution works." },
      { title: "Integration", text: "Connected to your website, tools and processes – with safeguards against wrong or unsuitable answers." },
      { title: "Operation & improvement", text: "We monitor quality and costs and improve the solution based on real usage." },
    ],
    aiNote:
      "We use AI ourselves every day – in concept, development and testing. This hands-on experience flows directly into your solution: we know where models shine and where they have limits.",
    faq: [
      { q: "Does AI even make sense for a small business?", a: "Often especially then. Even a website assistant or automated email sorting can save several hours a week. We deliberately start small." },
      { q: "What happens to our data?", a: "We clarify in advance which data is processed and choose providers with suitable data protection terms – on request with servers in the EU or with open-source models." },
      { q: "What if the AI gives wrong answers?", a: "We limit the assistant to verified content, have it cite sources and route unclear cases to a human." },
      { q: "What are the running costs?", a: "Model providers charge by usage. We give you a realistic estimate in advance and choose the model that fits the use case." },
    ],
  },
  social: {
    title: "Social Media",
    description: "Strategic social media campaigns that grow your brand and activate your community.",
    category: "Marketing",
    features: ["Content strategy", "Community management", "Performance marketing", "Influencer partnerships"],
    intro: {
      heading: "A presence that suits you and delivers results",
      paragraphs: [
        "Not every business needs to be on every platform. We find out where your audience actually spends time and develop a strategy that realistically fits your resources.",
        "From content planning, design and copy to paid campaigns: we help you find an authentic voice, stay visible regularly and turn followers into customers.",
      ],
    },
    outcomes: [
      "A clear strategy instead of posting on gut feeling",
      "A consistent look that matches your brand",
      "Regular content without constant stress",
      "Measurable results and clear reports",
    ],
    offerings: [
      { title: "Strategy & analysis", text: "Audience, platforms, competition and goals – the foundation for everything else." },
      { title: "Content calendar", text: "Topics, formats and rhythm for the coming weeks, so you never have to ask what to post today." },
      { title: "Content production", text: "Graphics, carousels, reels and copy in your brand's style – or templates your team can use itself." },
      { title: "Community management", text: "Answering comments and messages kindly and promptly, and staying in touch with customers." },
      { title: "Ad campaigns", text: "Targeted ads on Instagram, Facebook, LinkedIn or TikTok with a clear budget and goal." },
      { title: "Reporting", text: "Easy-to-understand reports: what worked, what didn't and what we change next?" },
    ],
    useCases: [
      { title: "Local visibility", text: "A café, hotel or shop reaches people in the region and stays on regular customers' minds." },
      { title: "Product launch or opening", text: "A campaign with a lead-up, countdown and ads, so the right people know when you start." },
      { title: "Recruiting on social media", text: "Insights into the team and targeted ads that reach skilled workers where they scroll anyway." },
    ],
    process: [
      { title: "Analysis", text: "A review of your channels, your audience and your competitors." },
      { title: "Strategy", text: "Goals, platforms, topics and tone of voice – captured in a compact plan." },
      { title: "Execution", text: "Content production and publishing according to the content calendar, with ads if you like." },
      { title: "Evaluation", text: "Monthly analysis of the numbers and adjustment of the strategy." },
    ],
    aiNote:
      "AI supports topic research, draft copy and the analysis of metrics. What gets published is written and checked by us – so your channels sound like you, not like a machine.",
    faq: [
      { q: "Which platforms should I be active on?", a: "Where your audience is. For many local businesses that's Instagram and Google; in B2B it's often LinkedIn. We clarify this in the analysis." },
      { q: "How often do I need to post?", a: "Consistency matters more than volume. We plan a rhythm you can keep up – better two good posts a week than seven rushed ones." },
      { q: "Do you take over the channels completely?", a: "Just as you prefer: from strategy and templates for your team to full management including community management." },
      { q: "How big should the ad budget be?", a: "Even small budgets can reach local audiences. We start with a test budget and increase it where it pays off." },
    ],
  },
};
