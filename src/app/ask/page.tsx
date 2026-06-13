"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Loader2, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { GuidanceCard } from "@/components/guidance-card";
import { DemoScenarios } from "@/components/demo-scenarios";
import type { CivicGuidance, ChatMessage } from "@/lib/types";
import { generateId } from "@/lib/utils";

export default function AskPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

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
        body: JSON.stringify({ message: text.trim() }),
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
    } catch {
      const errorMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: "Sorry, something went wrong. Please try again.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold text-haq-blue">Ask HaqAI</h1>
        <p className="text-gray-600">
          Describe your problem in English, Urdu, or Roman Urdu
        </p>
      </div>

      {messages.length === 0 && (
        <div className="mb-8">
          <DemoScenarios onSelect={(msg) => { setInput(msg); sendMessage(msg); }} />
        </div>
      )}

      <div className="rounded-xl border bg-white shadow-sm">
        <ScrollArea className="h-[500px] p-4">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-gray-400">
              <Bot className="mb-4 h-16 w-16 text-haq-green/30" />
              <p className="text-lg font-medium">How can I help you today?</p>
              <p className="mt-1 text-sm">
                Try: &quot;My passport application is delayed&quot; or &quot;Mera passport delay ho gaya hai&quot;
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
                    <div className="mt-4 ml-11">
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
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span className="text-sm">Analyzing your issue...</span>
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
              placeholder="Describe your problem here..."
              className="min-h-[44px] resize-none"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <Button type="submit" disabled={loading || !input.trim()} className="shrink-0">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
          {messages.length > 0 && (
            <div className="mt-3">
              <DemoScenarios onSelect={(msg) => sendMessage(msg)} />
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
