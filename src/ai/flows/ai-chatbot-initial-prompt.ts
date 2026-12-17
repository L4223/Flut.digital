'use server';

import { siteConfig } from '@/config/site';
import type { Locale } from '@/lib/i18n';

export type AIChatbotInitialPromptInput = { locale?: Locale };
export type AIChatbotInitialPromptOutput = { greeting: string };

/**
 * The greeting is static: it needs no model call, appears instantly and does
 * not use up the Groq free-tier quota every time someone opens the chat.
 */
export async function aiChatbotInitialPrompt(input: AIChatbotInitialPromptInput): Promise<AIChatbotInitialPromptOutput> {
  if (input?.locale === 'en') {
    return {
      greeting: `Hello! I'm the AI assistant of ${siteConfig.name}. Feel free to ask me about our services – web development, AI solutions, 3D & AR, branding or social media.`,
    };
  }
  return {
    greeting: `Hallo! Ich bin der KI-Assistent von ${siteConfig.name}. Fragen Sie mich gern zu unseren Leistungen – Webentwicklung, KI-Lösungen, 3D & AR, Branding oder Social Media.`,
  };
}
