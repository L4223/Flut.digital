"use client"
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lightbulb, DraftingCompass, Code, Rocket, Sparkles, UserCheck, Gauge, ShieldCheck } from "lucide-react";
import { useLocale, useT } from "@/components/i18n/locale-provider";

const stepsDe = [
  {
    title: "Discovery & Strategie",
    icon: Lightbulb,
    human: "Wir verstehen Ihr Geschäft, Ihre Zielgruppe und Ihre Ziele.",
    ai: "KI beschleunigt Recherche, Wettbewerbsanalyse und das Strukturieren von Anforderungen.",
  },
  {
    title: "Design & Prototyp",
    icon: DraftingCompass,
    human: "Wir gestalten ein Konzept, das zu Ihrer Marke passt.",
    ai: "Mit KI entstehen früh klickbare Prototypen statt statischer Entwürfe – Sie testen echte Abläufe.",
  },
  {
    title: "Entwicklung",
    icon: Code,
    human: "Wir entscheiden Architektur und Qualität und prüfen jede Zeile.",
    ai: "KI-Coding-Assistenten übernehmen Routinecode, Tests und Code-Reviews.",
  },
  {
    title: "Launch & Optimierung",
    icon: Rocket,
    human: "Wir bringen Ihr Projekt live und begleiten es weiter.",
    ai: "Automatisierte Prüfungen für Barrierefreiheit, Performance und SEO decken Schwachstellen auf.",
  },
];

const principlesDe = [
  {
    icon: Gauge,
    title: "Effizienter",
    text: "KI übernimmt Routinearbeit. Ihr Budget fließt in Konzept, Design und Details.",
  },
  {
    icon: UserCheck,
    title: "Mensch entscheidet",
    text: "Jedes Ergebnis wird von uns geprüft, bevor es live geht. KI ist Werkzeug, nicht Autor.",
  },
  {
    icon: ShieldCheck,
    title: "Verantwortungsvoll",
    text: "Vertrauliche Daten geben wir nur nach Absprache an KI-Dienste weiter.",
  },
];

const stepsEn: typeof stepsDe = [
  {
    title: "Discovery & Strategy",
    icon: Lightbulb,
    human: "We understand your business, your audience and your goals.",
    ai: "AI speeds up research, competitor analysis and structuring requirements.",
  },
  {
    title: "Design & Prototype",
    icon: DraftingCompass,
    human: "We design a concept that fits your brand.",
    ai: "With AI, clickable prototypes appear early instead of static drafts – you test real flows.",
  },
  {
    title: "Development",
    icon: Code,
    human: "We decide on architecture and quality and review every line.",
    ai: "AI coding assistants take over routine code, tests and code reviews.",
  },
  {
    title: "Launch & Optimisation",
    icon: Rocket,
    human: "We take your project live and keep supporting it.",
    ai: "Automated checks for accessibility, performance and SEO uncover weak spots.",
  },
];

const principlesEn: typeof principlesDe = [
  {
    icon: Gauge,
    title: "More efficient",
    text: "AI handles routine work. Your budget goes into concept, design and details.",
  },
  {
    icon: UserCheck,
    title: "Humans decide",
    text: "We review every result before it goes live. AI is a tool, not the author.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible",
    text: "We only share confidential data with AI services after agreeing it with you.",
  },
];

export default function ProcessSection() {
  const { locale } = useLocale();
  const t = useT();
  const steps = locale === "en" ? stepsEn : stepsDe;
  const principles = locale === "en" ? principlesEn : principlesDe;
  const lineRef = useRef<HTMLDivElement>(null);
  const play = useInView(lineRef, { amount: 0.3 });

  return (
    <section aria-labelledby="prozess-titel">
      <motion.div
        className="mx-auto mb-14 max-w-3xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-semibold text-accent">
          <Sparkles className="h-4 w-4" aria-hidden /> {t("KI-gestützter Workflow", "AI-assisted workflow")}
        </p>
        <h2 id="prozess-titel" className="text-3xl font-bold tracking-tighter md:text-4xl">
          {t("Erfahrung am Steuer, KI als Turbo", "Experience at the wheel, AI as the turbo")}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          {t(
            "Wir setzen künstliche Intelligenz gezielt in jedem Projektschritt ein – für kürzere Wege, mehr Zeit für Qualität und bessere Ergebnisse. Die Entscheidungen treffen wir.",
            "We use artificial intelligence deliberately in every project step – for shorter paths, more time for quality and better results. The decisions are ours.",
          )}
        </p>
      </motion.div>

      <div ref={lineRef} data-play={play} className="relative">
        {/* Connecting line with flowing data (desktop) */}
        <div className="illu pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 bg-border lg:block" aria-hidden="true">
          <div className="illu-dash h-full w-full" />
        </div>

        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border bg-background shadow-[0_0_0_6px_hsl(var(--background))]">
                <step.icon className="h-6 w-6 text-primary" aria-hidden />
              </div>
              <div className="flex flex-1 flex-col rounded-2xl border bg-secondary/40 p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("Schritt", "Step")} {i + 1}</p>
                <h3 className="mt-1 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-muted-foreground">{step.human}</p>
                <p className="mt-4 flex gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="sr-only">{t("KI-Unterstützung: ", "AI support: ")}</span>
                    {step.ai}
                  </span>
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {principles.map((p) => (
          <div key={p.title} className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-secondary/60">
              <p.icon className="h-5 w-5 text-accent" aria-hidden />
            </div>
            <div>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
