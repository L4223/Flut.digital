import { ContactForm } from "@/components/contact-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig, getSiteText } from "@/config/site";
import { getLocale } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "en"
    ? { title: "Contact", description: "Request a project or book a free initial call – via form, email or phone." }
    : { title: "Kontakt", description: "Projekt anfragen oder ein unverbindliches Erstgespräch vereinbaren – per Formular, E-Mail oder Telefon." };
}

const { email, phone } = siteConfig.contact;

export default async function KontaktPage() {
  const locale = await getLocale();
  const t = (de: string, en: string) => (locale === "en" ? en : de);
  const { region, hours } = getSiteText(locale);
  const termineMailto = `mailto:${email}?subject=${encodeURIComponent(t("Anfrage Erstgespräch", "Initial call request"))}&body=${encodeURIComponent(
    t("Hallo,\n\nich hätte gern ein Erstgespräch. Mögliche Termine:\n\n", "Hello,\n\nI would like to book an initial call. Possible dates:\n\n"),
  )}`;
  return (
    <div className="container mx-auto max-w-6xl px-8 py-16 md:py-24">
      <header className="text-center mb-12 md:mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">{t("Kontakt aufnehmen", "Get in touch")}</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          {t("Wir freuen uns darauf, von Ihnen zu hören. Lassen Sie uns über Ihr nächstes Projekt sprechen.", "We look forward to hearing from you. Let's talk about your next project.")}
        </p>
      </header>

      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-3">
            <Card className="bg-secondary/50 border-0">
                <CardHeader>
                    <CardTitle>{t("Schreiben Sie uns eine Nachricht", "Send us a message")}</CardTitle>
                    <CardDescription>{t("Wir melden uns in der Regel innerhalb von 24 Stunden bei Ihnen.", "We usually get back to you within 24 hours.")}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ContactForm />
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <div className="space-y-8">
                <div>
                    <h2 className="text-xl font-semibold mb-4">{t("Direkter Draht", "Direct contact")}</h2>
                    <div className="space-y-4 text-muted-foreground">
                        <div className="flex items-start gap-4">
                            <Mail className="h-5 w-5 mt-1 shrink-0 text-primary" aria-hidden="true"/>
                            <div>
                                <h3 className="font-semibold text-foreground">{t("E-Mail & Telefon", "Email & phone")}</h3>
                                <a href={`mailto:${email}`} className="inline-block py-1 hover:text-primary transition-colors">{email}</a>
                                <br />
                                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-block py-1 hover:text-primary transition-colors">{phone}</a>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <MapPin className="h-5 w-5 mt-1 shrink-0 text-primary" aria-hidden="true"/>
                            <div>
                                <h3 className="font-semibold text-foreground">{t("Standort", "Location")}</h3>
                                <p>{region}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <Separator />
                
                <div>
                    <h2 className="text-xl font-semibold mb-4">{t("Erstgespräch vereinbaren", "Book an initial call")}</h2>
                    <div className="space-y-4 text-muted-foreground">
                        <div className="flex items-start gap-4">
                            <Calendar className="h-5 w-5 mt-1 shrink-0 text-primary" aria-hidden="true"/>
                            <div>
                                <h3 className="font-semibold text-foreground">{t("Unverbindliches Erstgespräch", "Free, no-obligation call")}</h3>
                                <p>{t("Nennen Sie uns kurz Ihr Anliegen und ein paar passende Termine – wir melden uns mit einer Bestätigung.", "Briefly tell us what it's about and a few dates that suit you – we'll confirm by email.")}</p>
                                <a href={termineMailto} className="text-primary font-semibold hover:underline mt-2 inline-block py-1">{t("Termin per E-Mail anfragen", "Request a date by email")} &rarr;</a>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <Clock className="h-5 w-5 mt-1 shrink-0 text-primary" aria-hidden="true"/>
                            <div>
                                <h3 className="font-semibold text-foreground">{t("Verfügbarkeit", "Availability")}</h3>
                                <p>{hours}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
