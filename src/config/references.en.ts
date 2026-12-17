import type { Reference } from "./references";

type ReferenceTextEn = Pick<Reference, "title" | "description" | "category" | "features"> &
  Partial<Pick<Reference, "client" | "challenge" | "solution" | "aiNote" | "imageHint">> & {
    details: string;
    /** Alt texts in the same order as the German gallery. */
    galleryAlts?: string[];
  };

/** English texts for the static case studies, keyed by slug. */
export const referencesEn: Record<string, ReferenceTextEn> = {
  "bei-jost": {
    title: "Bei Jost – Café, Shop & B&B",
    client: "Café Bei Jost, Dänisch-Nienhof",
    category: "Website & CMS",
    description:
      "A warm, fast website for a village café on the Baltic coast – with its own admin area where the menu, opening hours and news are updated without any technical knowledge.",
    imageHint: "Café website home page",
    galleryAlts: ["Menu with cakes and drinks on the Bei Jost website"],
    challenge:
      "The café needed a website that captures the charm of the place and that the team can keep up to date itself – without complicated systems and without technical knowledge.",
    solution:
      "An original design with warm colours and playful typography, a home page with jump links to the menu, B&B, opening hours and directions, and a password-protected dashboard where all content is edited directly.",
    details:
      "The site is built with Next.js and stores its content in a lean key-value store. Structured data (JSON-LD) for the café and the B&B helps Google show opening hours and the address correctly. It is built to be accessible and optimised for smartphones – where most guests look up opening hours.",
    features: [
      "Custom design with its own visual style",
      "Admin dashboard for menu, hours & news",
      "Live opening status on the home page",
      "Structured data for Google (JSON-LD)",
      "Mobile-optimised & accessible",
    ],
  },
  "kiel-visionen": {
    title: "Kiel Visionen – designing playgrounds in AR",
    client: "Participation project for children",
    category: "Web app & AR",
    description:
      "Children scan a location, place 3D play equipment with augmented reality and submit their idea. The city administration sees on a dashboard which wishes come up most often.",
    imageHint: "AR web app home page",
    challenge:
      "Involving children in planning playgrounds and schoolyards is often paper-based and abstract. The goal was a tool that is fun and still delivers results that can be evaluated.",
    solution:
      "A web app with no installation: enter a location code or scan a QR code, choose a 3D object, place it at the real location with AR and submit the idea with a title and description. An admin area shows statistics per location and lets staff add new locations and objects.",
    details:
      "3D models are displayed right in the browser with model-viewer and open in AR on smartphones. Firebase handles sign-in, the database and image uploads. It was built with an AI-assisted workflow: concept, data model and first screens were created in dialogue with AI and then reviewed and refined by hand.",
    aiNote: "Concept, data model and prototype were developed with AI assistance and then refined in a targeted way.",
    features: [
      "AR right in the browser – no app needed",
      "Location codes & QR codes for real places",
      "Idea gallery per location",
      "Evaluation dashboard for the administration",
    ],
  },
  schoolxr: {
    title: "SchoolXR – 3D learning content for the classroom",
    client: "Bachelor's thesis in cooperation with Dataport",
    category: "WebXR & Education",
    description:
      "A tool that lets teachers combine 3D models with explanations and tasks – right in the browser, on PC, tablet and phone, without special XR hardware.",
    imageHint: "WebXR learning platform",
    challenge:
      "3D and augmented reality can make lessons more vivid, but in schools they often fail because of hardware, installations and data protection.",
    solution:
      "A web application with two paths: teachers choose a model, add hotspots with subject information and tasks and get a ready-made learning template. Students open the template, explore the model and work on the tasks.",
    details:
      "The application uses the Sketchfab library as a source of 3D models and is designed for integration into learning management systems such as Moodle and dBildungscloud.",
    features: [
      "Guided flow: choose, customise, done",
      "Hotspots with explanations & quiz questions",
      "Runs on PC, tablet and phone",
      "Designed for Moodle & dBildungscloud",
    ],
  },
};
