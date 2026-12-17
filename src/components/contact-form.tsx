"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import CtaButton from "./cta-button"
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";
import { useMemo } from "react";
import { useT } from "@/components/i18n/locale-provider";


type Translate = (de: string, en: string) => string

const makeSchema = (t: Translate) =>
  z.object({
    name: z.string().min(2, t("Name muss mindestens 2 Zeichen lang sein.", "Name must be at least 2 characters long.")),
    email: z.string().email(t("Bitte geben Sie eine gültige E-Mail-Adresse ein.", "Please enter a valid email address.")),
    message: z
      .string()
      .min(10, t("Ihre Nachricht muss mindestens 10 Zeichen lang sein.", "Your message must be at least 10 characters long."))
      .max(1000, t("Ihre Nachricht darf 1000 Zeichen nicht überschreiten.", "Your message must not exceed 1000 characters.")),
  })

type FormValues = z.infer<ReturnType<typeof makeSchema>>

export function ContactForm() {
  const { toast } = useToast()
  const t = useT()
  const formSchema = useMemo(() => makeSchema(t), [t])

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  })

  async function onSubmit(values: FormValues) {
    try {
      if (!db) throw new Error("Firestore ist nicht konfiguriert.");
      await addDoc(collection(db, "contactSubmissions"), {
        ...values,
        submittedAt: serverTimestamp(),
      });
      
      toast({
        title: t("Nachricht gesendet!", "Message sent!"),
        description: t("Vielen Dank für Ihre Kontaktaufnahme. Wir werden uns bald bei Ihnen melden.", "Thank you for getting in touch. We'll get back to you soon."),
      });
      
      form.reset();

    } catch (error) {
      console.error("Error writing document: ", error);
       toast({
        variant: "destructive",
        title: t("Fehler!", "Error!"),
        description: t("Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.", "Your message could not be sent. Please try again later."),
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder={t("Ihr Name", "Your name")} autoComplete="name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("E-Mail", "Email")}</FormLabel>
                <FormControl>
                  <Input type="email" placeholder={t("ihre@email.de", "you@example.com")} autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("Ihre Nachricht", "Your message")}</FormLabel>
              <FormControl>
                <Textarea placeholder={t("Worum geht es in Ihrem Projekt?", "What is your project about?")} rows={6} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <CtaButton type="submit" disabled={form.formState.isSubmitting} className="shrink-0">
            {form.formState.isSubmitting ? t("Wird gesendet …", "Sending …") : t("Nachricht senden", "Send message")}
          </CtaButton>
          <p className="text-sm text-muted-foreground">
            {t("Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet. Details in der", "Your details are only used to handle your enquiry. Details in our")}{" "}
            <Link href="/recht/datenschutz" className="underline underline-offset-2 hover:text-primary">
              {t("Datenschutzerklärung", "privacy policy")}
            </Link>
            .
          </p>
        </div>
      </form>
    </Form>
  )
}
