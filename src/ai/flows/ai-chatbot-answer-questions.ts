'use server';

import { groqChat } from '@/ai/groq';
import { getServices } from '@/config/services';
import { siteConfig } from '@/config/site';
import type { Locale } from '@/lib/i18n';

export type AIChatbotAnswerQuestionsInput = { question: string; locale?: Locale };
export type AIChatbotAnswerQuestionsOutput = { answer: string };

const MAX_QUESTION_LENGTH = 500;

const systemPromptDe = `Du bist der freundliche KI-Assistent der Digitalagentur ${siteConfig.name} aus ${siteConfig.contact.region}.
Antworte immer auf Deutsch, kurz und hilfreich (höchstens 4 Sätze), in der Sie-Form.

Leistungen von ${siteConfig.name}:
${getServices('de').map((s) => `- ${s.title}: ${s.description}`).join('\n')}

${siteConfig.name} setzt KI gezielt im eigenen Entwicklungsprozess ein (Recherche, Prototypen, Code, Qualitätsprüfung); Entscheidungen und Abnahme liegen beim Menschen.
Kontakt: ${siteConfig.contact.email}, ${siteConfig.contact.phone}, Kontaktformular unter /kontakt.

Regeln:
- Beantworte nur Fragen zu ${siteConfig.name}, seinen Leistungen, Projekten und Arbeitsweise.
- Erfinde keine Preise, Termine, Kunden oder Zusagen. Verweise bei solchen Fragen auf ein persönliches Gespräch über die Kontaktdaten.
- Bei themenfremden Fragen erkläre freundlich, dass du nur zu ${siteConfig.name} Auskunft geben kannst.`;

const systemPromptEn = `You are the friendly AI assistant of the digital agency ${siteConfig.name} from Schwedeneck near Kiel, Germany.
Always answer in English, briefly and helpfully (at most 4 sentences), in a polite, professional tone.

Services of ${siteConfig.name}:
${getServices('en').map((s) => `- ${s.title}: ${s.description}`).join('\n')}

${siteConfig.name} uses AI deliberately in its own development process (research, prototypes, code, quality checks); decisions and sign-off stay with people.
Contact: ${siteConfig.contact.email}, ${siteConfig.contact.phone}, contact form at /kontakt.

Rules:
- Only answer questions about ${siteConfig.name}, its services, projects and way of working.
- Do not make up prices, dates, clients or commitments. For such questions, refer to a personal conversation via the contact details.
- For off-topic questions, kindly explain that you can only provide information about ${siteConfig.name}.`;

export async function aiChatbotAnswerQuestions(input: AIChatbotAnswerQuestionsInput): Promise<AIChatbotAnswerQuestionsOutput> {
  const en = input?.locale === 'en';
  const question = String(input?.question ?? '').trim().slice(0, MAX_QUESTION_LENGTH);
  if (!question) return { answer: en ? 'How can I help you?' : 'Wie kann ich Ihnen helfen?' };

  try {
    const answer = await groqChat([
      { role: 'system', content: en ? systemPromptEn : systemPromptDe },
      { role: 'user', content: question },
    ]);
    return { answer };
  } catch (error) {
    // Details stay in the server log; visitors get a helpful message instead.
    console.error('[chat]', error);
    const rateLimited = error instanceof Error && error.message.includes(' 429');
    return {
      answer: en
        ? rateLimited
          ? `I'm receiving a lot of questions right now. Please try again in a minute – or write to us directly at ${siteConfig.contact.email}.`
          : `I can't answer right now, unfortunately. Feel free to email us at ${siteConfig.contact.email} or use the contact form.`
        : rateLimited
        ? `Gerade erreichen mich sehr viele Fragen. Bitte versuchen Sie es in einer Minute erneut – oder schreiben Sie uns direkt an ${siteConfig.contact.email}.`
        : `Ich kann gerade leider nicht antworten. Schreiben Sie uns gern an ${siteConfig.contact.email} oder nutzen Sie das Kontaktformular.`,
    };
  }
}
