"use client";
import Image from "next/image";
import { Check, Zap, Target } from "lucide-react";
import CtaButton from "@/components/cta-button";
import Link from "next/link";
import { motion } from "framer-motion";
import { useT } from "@/components/i18n/locale-provider";

const teamMembers = [
  {
    name: "Lasse Knodt",
    role: "CEO & Lead Developer",
    imageUrl: "/images/profilbild-1.png",
    imageHint: "professional portrait",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeInOut",
    },
  }),
};

export default function UeberPage() {
  const t = useT();
  return (
    <div className="container mx-auto px-8 py-16 md:py-24 space-y-24 md:space-y-32">
      <motion.header
        className="text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
          {t("Wir sind Flut.digital", "We are Flut.digital")}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          {t(
            "Eine Digitalagentur, die an der Schnittstelle von Design, Technologie und Strategie agiert, um außergewöhnliche digitale Erlebnisse zu schaffen.",
            "A digital agency working at the intersection of design, technology and strategy to create exceptional digital experiences.",
          )}
        </p>
      </motion.header>

      <motion.div
        className="grid md:grid-cols-3 gap-8 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        <motion.div
          variants={cardVariants}
          className="p-8 bg-secondary/50 rounded-lg"
        >
          <Target className="w-12 h-12 mx-auto mb-4 text-primary" />
          <h2 className="text-xl font-bold mb-2">{t("Unsere Mission", "Our mission")}</h2>
          <p className="text-muted-foreground">
            {t(
              "Innovative Lösungen entwickeln, die echten Mehrwert schaffen und unsere Kunden im digitalen Zeitalter voranbringen.",
              "Building innovative solutions that create real value and move our clients forward in the digital age.",
            )}
          </p>
        </motion.div>
        <motion.div
          variants={cardVariants}
          className="p-8 bg-secondary/50 rounded-lg"
        >
          <Zap className="w-12 h-12 mx-auto mb-4 text-primary" />
          <h2 className="text-xl font-bold mb-2">{t("Unsere Vision", "Our vision")}</h2>
          <p className="text-muted-foreground">
            {t(
              "Die führende Agentur für anspruchsvolle digitale Transformationen zu sein, die für Qualität und Kreativität bekannt ist.",
              "To be the leading agency for ambitious digital transformations, known for quality and creativity.",
            )}
          </p>
        </motion.div>
        <motion.div
          variants={cardVariants}
          className="p-8 bg-secondary/50 rounded-lg"
        >
          <Check className="w-12 h-12 mx-auto mb-4 text-primary" />
          <h2 className="text-xl font-bold mb-2">{t("Unsere Werte", "Our values")}</h2>
          <p className="text-muted-foreground">
            {t(
              "Partnerschaft, Transparenz, Exzellenz und eine unstillbare Neugier treiben uns jeden Tag an.",
              "Partnership, transparency, excellence and an endless curiosity drive us every day.",
            )}
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12">
          {t("Das Team", "The team")}
        </h2>
        <div className="flex justify-center gap-8 md:gap-16">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-4">
                <Image
                  src={member.imageUrl}
                  sizes="160px"
                  alt={member.name}
                  width={400}
                  height={400}
                  data-ai-hint={member.imageHint}
                  className="rounded-full object-cover w-full h-full border-4 border-primary/50"
                />
              </div>
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-muted-foreground">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2 className="text-3xl font-bold mb-4">
          {t("Interesse an einer Zusammenarbeit?", "Interested in working together?")}
        </h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          {t(
            "Wir sind immer auf der Suche nach neuen Herausforderungen und spannenden Projekten.",
            "We are always looking for new challenges and exciting projects.",
          )}
        </p>
        <CtaButton asChild size="lg">
          <Link href="/kontakt">{t("Lassen Sie uns reden", "Let's talk")}</Link>
        </CtaButton>
      </motion.div>
    </div>
  );
}
