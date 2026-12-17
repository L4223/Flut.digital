
"use client"

import CtaButton from "@/components/cta-button";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useT } from "@/components/i18n/locale-provider";

// Three.js loads after the hero text, keeping it out of the critical bundle.
const HeroWaveAnimation = dynamic(() => import("./hero-wave-animation"), { ssr: false });

export default function Hero() {
    const t = useT();
    return (
        <section className="relative w-full h-[80vh] min-h-[500px] md:h-screen flex items-center justify-center text-center overflow-hidden">
            <HeroWaveAnimation />
            {/* Soft vignette behind the text only; transparent at the edges so the section has no visible border. */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,hsl(var(--background)/0.7),transparent)]" />
            
            <div className="relative z-10 container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-10 text-transparent bg-clip-text bg-gradient-to-br from-foreground to-muted-foreground leading-tight md:leading-tight lg:leading-snug">
                        {t("Digitale Lösungen,", "Digital solutions")}<br />{t("die begeistern.", "that inspire.")}
                    </h1>
                    <p className="max-w-xl md:max-w-2xl mx-auto text-base md:text-xl text-muted-foreground mb-10">
                        {t("Webdesign, KI-Integrationen und 3D/AR-Erlebnisse – entwickelt mit einem KI-gestützten Workflow, der schneller zu besseren Ergebnissen führt.", "Web design, AI integrations and 3D/AR experiences – built with an AI-assisted workflow that gets to better results faster.")}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <CtaButton asChild size="lg" className="flex-shrink-0">
                            <Link href="/kontakt" className="flex items-center whitespace-nowrap">
                                <span>{t("Projekt starten", "Start a project")}</span>
                                <ArrowRight className="ml-2"/>
                            </Link>
                        </CtaButton>
                        <Link href="/leistungen" className="font-semibold hover:text-primary transition-colors">
                            {t("Unsere Leistungen entdecken", "Explore our services")}
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
