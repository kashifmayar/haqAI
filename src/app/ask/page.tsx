"use client";

import { Suspense, useState, useRef, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import { Send, Loader2, Bot, User, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DemoScenarios } from "@/components/demo-scenarios";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Disclaimer } from "@/components/disclaimer";
import { useLanguage } from "@/contexts/language-context";
import type { CivicGuidance, ChatMessage } from "@/lib/types";
import { generateId } from "@/lib/utils";

const GuidanceCard = dynamic(
  () => import("@/components/guidance-card").then((m) => m.GuidanceCard),
  {
    loading: () => (
      <div className="flex items-center gap-2 py-8 text-gray-400">
        <Loader2 className="h-5 w-5 animate-spin" />
        Loading guidance...
      </div>
    ),
  }
);

function AskChatInner() {
  const searchParams = useSearchParams();
  const { language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const autoSentRef = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || loading) return;

      setError(null);
      const userMessage: ChatMessage = {
        id: generateId(),
        role: "user",
        content: text.trim(),
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text.trim(), language }),
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.error || "Request failed");

        const assistantMessage: ChatMessage = {
          id: generateId(),
          role: "assistant",
          content: data.guidance.situationSummary,
          guidance: data.guidance as CivicGuidance,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to reach HaqAI. Please check your connection and try again."
        );
        const errorMessage: ChatMessage = {
          id: generateId(),
          role: "assistant",
          content:
            "Sorry, I could not process your request right now. You can try again or browse the Rights Library for verified guidance.",
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setLoading(false);
      }
    },
    [loading, language]
  );

  // Auto-send from URL ?q= parameter (demo from homepage)
  useEffect(() => {
    const q = searchParams.get("q");
    if (q && !autoSentRef.current) {
      autoSentRef.current = true;
      setInput(q);
      sendMessage(q);
    }
  }, [searchParams, sendMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 text-center">
        <h1 className="mb-2 text-3xl font-bold text-haq-blue">Ask HaqAI</h1>
        <p className="text-gray-600">
          Describe your civic problem — passport, NADRA, police, salary, utilities, or
          government delays
        </p>
        <p className="mt-1 text-sm text-haq-green font-medium">
          Helping citizens know their rights and what to do next.
        </p>
      </div>

      <div className="mb-4 flex justify-center">
        <LanguageSwitcher />
      </div>

      {messages.length === 0 && (
        <div className="mb-6 animate-fade-in">
          <DemoScenarios onSelect={(msg) => sendMessage(msg)} />
        </div>
      )}

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <ScrollArea className="h-[min(500px,60vh)] p-4">
          {messages.length === 0 ? (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center text-gray-400">
              <Bot className="mb-4 h-16 w-16 text-haq-green/30" />
              <p className="text-lg font-medium text-gray-600">How can I help you today?</p>
              <p className="mt-2 max-w-sm text-sm">
                Try: &quot;My passport application is delayed&quot; or click a demo scenario
                above
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((msg) => (
                <div key={msg.id}>
                  <div className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                    {msg.role === "assistant" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-haq-green text-white">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-lg px-4 py-3 ${
                        msg.role === "user"
                          ? "bg-haq-blue text-white"
                          : "bg-gray-50 text-gray-800"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    </div>
                    {msg.role === "user" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-haq-blue text-white">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                  {msg.guidance && (
                    <div className="mt-4 ml-0 md:ml-11">
                      <GuidanceCard guidance={msg.guidance} />
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-3 text-gray-500">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-haq-green text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                  <Loader2 className="h-5 w-5 animate-spin text-haq-green" />
                  <span className="text-sm">Analyzing your issue and finding your rights...</span>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </ScrollArea>

        <form onSubmit={handleSubmit} className="border-t p-4">
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your problem in English, Urdu, or Roman Urdu..."
              className="min-h-[44px] resize-none"
              rows={1}
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <Button type="submit" disabled={loading || !input.trim()} className="shrink-0">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
          {messages.length > 0 && (
            <div className="mt-3">
              <DemoScenarios
                onSelect={(msg) => sendMessage(msg)}
                title="Try another scenario:"
              />
            </div>
          )}
        </form>
      </div>

      <div className="mt-6">
        <Disclaimer compact />
      </div>
    </div>
  );
}

function AskFallback() {
  return (
    <div className="container mx-auto flex min-h-[400px] items-center justify-center px-4">
      <Loader2 className="h-8 w-8 animate-spin text-haq-green" />
    </div>
  );
}

export default function AskPage() {
  return (
    <Suspense fallback={<AskFallback />}>
      <AskChatInner />
    </Suspense>
  );
}
