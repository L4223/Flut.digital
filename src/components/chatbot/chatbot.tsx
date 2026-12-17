"use client"

import { useState, useRef, useEffect, useId } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, Loader, MessageSquare, Send, User, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { aiChatbotInitialPrompt } from "@/ai/flows/ai-chatbot-initial-prompt"
import { aiChatbotAnswerQuestions } from "@/ai/flows/ai-chatbot-answer-questions"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"
import { useLocale, useT } from "@/components/i18n/locale-provider"

type Message = {
  id: number
  role: "user" | "bot"
  text: string
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const dialogId = useId()
  const titleId = useId()
  const { locale } = useLocale()
  const t = useT()

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsLoading(true);
      aiChatbotInitialPrompt({ locale })
        .then(response => setMessages([{ id: 1, role: "bot", text: response.greeting }]))
        .catch(() => setMessages([{ id: 1, role: "bot", text: t("Hallo! Wie kann ich Ihnen zu unseren Leistungen weiterhelfen?", "Hello! How can I help you with our services?") }]))
        .finally(() => setIsLoading(false));
    }
  }, [isOpen, messages.length, locale, t]);

  // A new language starts a fresh conversation with the matching greeting.
  useEffect(() => {
    setMessages([]);
  }, [locale]);

  // Move focus into the chat when it opens; Escape closes and returns focus.
  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeChat();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && !isLoading) inputRef.current?.focus();
  }, [isLoading, isOpen]);

  const closeChat = () => {
    setIsOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }

  useEffect(() => {
    // Radix renders a <style> tag before the viewport, so look it up by its attribute.
    const viewport = scrollAreaRef.current?.querySelector<HTMLDivElement>("[data-radix-scroll-area-viewport]");
    if (viewport) viewport.scrollTop = viewport.scrollHeight;
  }, [messages, isLoading])

  const handleSend = async () => {
    const question = input.trim()
    if (question === "" || isLoading) return

    const userMessage: Message = { id: Date.now(), role: "user", text: question }
    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await aiChatbotAnswerQuestions({ question, locale });
      const botMessage: Message = { id: Date.now() + 1, role: "bot", text: response.answer };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error calling AI:", error);
      const errorMessage: Message = { id: Date.now() + 1, role: "bot", text: t("Entschuldigung, es ist ein Fehler aufgetreten.", "Sorry, something went wrong.") };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.div
              className={cn("fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50", isOpen && "hidden")}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, duration: 0.5, type: "spring" }}
            >
              <Button
                ref={launcherRef}
                size="icon"
                className="rounded-full w-14 h-14 brand-gradient shadow-lg"
                onClick={() => setIsOpen(true)}
                aria-label={t("KI-Chat öffnen", "Open AI chat")}
                aria-expanded={isOpen}
                aria-controls={dialogId}
              >
                <MessageSquare className="w-6 h-6" aria-hidden="true" />
              </Button>
            </motion.div>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{t("Fragen? Chatten Sie mit unserer KI.", "Questions? Chat with our AI.")}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            id={dialogId}
            role="dialog"
            aria-labelledby={titleId}
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm h-[75dvh] max-h-[600px] bg-secondary rounded-xl border shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-3">
                <Bot className="w-6 h-6 text-primary" aria-hidden="true" />
                <h2 id={titleId} className="font-semibold text-lg">{t("Flut KI-Assistent", "Flut AI assistant")}</h2>
              </div>
              <Button variant="ghost" size="icon" onClick={closeChat} aria-label={t("Chat schließen", "Close chat")}>
                <X className="w-5 h-5" aria-hidden="true" />
              </Button>
            </div>

            {/* Chat Area */}
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
              <div className="space-y-6" role="log" aria-live="polite" aria-relevant="additions">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-end gap-2",
                      message.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {message.role === "bot" && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback><Bot size={20}/></AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        "max-w-[80%] rounded-xl px-4 py-2 text-sm",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-background"
                      )}
                    >
                      {message.text}
                    </div>
                     {message.role === "user" && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback><User size={20}/></AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-end gap-2 justify-start">
                     <Avatar className="w-8 h-8">
                        <AvatarFallback><Bot size={20}/></AvatarFallback>
                      </Avatar>
                    <div className="max-w-[80%] rounded-xl px-4 py-3 bg-background flex items-center gap-2">
                        <Loader className="w-4 h-4 animate-spin"/>
                        <span className="text-sm text-muted-foreground">{t("denkt nach …", "thinking …")}</span>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="relative">
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t("Stellen Sie eine Frage …", "Ask a question …")}
                  aria-label={t("Ihre Frage an den KI-Assistenten", "Your question for the AI assistant")}
                  className="pr-12 h-12"
                  maxLength={500}
                />
                <Button
                  size="icon"
                  className="absolute top-1/2 -translate-y-1/2 right-1.5 w-10 h-10 brand-gradient"
                  onClick={handleSend}
                  disabled={isLoading || input.trim() === ""}
                  aria-label={t("Frage senden", "Send question")}
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {t("Antworten erzeugt ein KI-Modell über Groq. Bitte keine persönlichen Daten eingeben.", "Answers are generated by an AI model via Groq. Please don't enter personal data.")}{" "}
                <Link href="/recht/datenschutz" className="underline underline-offset-2 hover:text-primary">{t("Datenschutz", "Privacy")}</Link>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
