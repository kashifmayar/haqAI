import Link from "next/link";
import {
  Scale,
  MessageSquare,
  BookOpen,
  FileText,
  ArrowRight,
  Shield,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DemoScenarios } from "@/components/demo-scenarios";
import { ProblemsWeSolve } from "@/components/problems-we-solve";
import { MetricsSection } from "@/components/metrics-section";
import { Disclaimer } from "@/components/disclaimer";
import { SITE, FOCUS_ISSUES } from "@/lib/constants";
import { getSiteMetrics } from "@/lib/stats";

const features = [
  {
    icon: MessageSquare,
    title: "Rights Analyzer",
    description: "Describe your problem — get your rights, next steps, and the right authority.",
  },
  {
    icon: Shield,
    title: "Plain Language",
    description: "No legal jargon. Guidance in English, Urdu, and Roman Urdu.",
  },
  {
    icon: FileText,
    title: "Complaint Drafts",
    description: "Ready-to-copy complaint letters in three languages.",
  },
  {
    icon: BookOpen,
    title: "Rights Library",
    description: "Browse curated civic issues across 10 categories.",
  },
];

const faqs = [
  {
    q: "Is HaqAI a lawyer?",
    a: "No. HaqAI provides general civic guidance to help you understand rights and procedures. For complex legal matters, consult a qualified lawyer.",
  },
  {
    q: "What problems does HaqAI handle?",
    a: "Passport delays, NADRA issues, police interactions, unpaid salary, consumer complaints, utility billing, government office delays, and more.",
  },
  {
    q: "Which languages are supported?",
    a: "English, Urdu (اردو), and Roman Urdu. Ask in any language and receive guidance accordingly.",
  },
  {
    q: "Is my data stored?",
    a: "No. Conversations are processed in real-time and not saved on our servers.",
  },
  {
    q: "How reliable is the information?",
    a: "Verified answers come from our curated knowledge base. Confidence levels are always shown clearly.",
  },
];

export default function HomePage() {
  const metrics = getSiteMetrics();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-haq-blue via-haq-blue to-haq-green-dark text-white">
        <div className="container relative mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center animate-fade-in">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
              <Scale className="h-4 w-4" />
              {SITE.title}
            </div>
            <p className="mb-4 text-2xl font-bold leading-relaxed text-green-200 md:text-4xl" dir="rtl">
              {SITE.sloganUrdu}
            </p>
            <h1 className="mb-4 text-3xl font-bold md:text-5xl">{SITE.sloganEnglish}</h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">{SITE.description}</p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="bg-white text-haq-blue hover:bg-blue-50">
                <Link href="/ask">
                  Ask HaqAI Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/60 bg-transparent text-white hover:bg-white/15 hover:text-white"
              >
                <Link href="/library">Browse Rights Library</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why HaqAI */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-haq-blue">Why HaqAI?</h2>
            <p className="text-lg text-gray-600">
              Millions of Pakistanis face government problems without knowing their rights or
              where to complain. HaqAI is built for exactly these moments.
            </p>
            <p className="mt-3 font-medium text-haq-green">{SITE.tagline}</p>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {FOCUS_ISSUES.map((issue) => (
              <span
                key={issue}
                className="rounded-full border border-haq-green/20 bg-haq-green-light px-4 py-1.5 text-sm font-medium text-haq-green-dark"
              >
                {issue}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProblemsWeSolve />

      {/* How It Works */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-haq-blue">How It Works</h2>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            {[
              { step: "1", title: "Describe Your Problem", desc: "Passport delay, unpaid salary, police issue — in any language" },
              { step: "2", title: "Get Clear Guidance", desc: "Your rights, numbered steps, and the relevant authority" },
              { step: "3", title: "Take Action", desc: "Copy or download a formal complaint draft instantly" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-haq-green text-xl font-bold text-white shadow-md">
                  {s.step}
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Questions */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="mb-2 flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-haq-green" />
            <h2 className="text-3xl font-bold text-haq-blue">Try a Demo</h2>
          </div>
          <p className="mb-8 text-gray-600">
            Click any scenario to open the assistant with a pre-filled example
          </p>
          <DemoScenarios linkMode title="" />
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-haq-blue">Features</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} className="transition-all hover:-translate-y-1 hover:shadow-md">
                <CardContent className="p-6">
                  <f.icon className="mb-4 h-10 w-10 text-haq-green" />
                  <h3 className="mb-2 font-semibold">{f.title}</h3>
                  <p className="text-sm text-gray-600">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <MetricsSection />

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-2xl px-4">
          <h2 className="mb-8 text-center text-3xl font-bold text-haq-blue">FAQ</h2>
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-gray-600">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-haq-blue-light py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-haq-blue">Ready to Know Your Rights?</h2>
          <p className="mb-2 text-gray-600">
            {metrics.civicIssues}+ civic issues. {metrics.rightsCategories} categories. 3 languages.
          </p>
          <p className="mb-8 text-sm text-gray-500">Free to use. No account required.</p>
          <Button asChild size="lg">
            <Link href="/ask">
              Start Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <div className="mx-auto mt-8 max-w-xl">
            <Disclaimer compact />
          </div>
        </div>
      </section>
    </>
  );
}
