import Link from "next/link";
import {
  Scale,
  MessageSquare,
  BookOpen,
  FileText,
  ArrowRight,
  Shield,
  Users,
  CheckCircle,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const features = [
  {
    icon: MessageSquare,
    title: "Ask Anything",
    description: "Describe your problem in plain language. HaqAI understands English, Urdu, and Roman Urdu.",
  },
  {
    icon: Shield,
    title: "Know Your Rights",
    description: "Get clear explanations of your legal rights without complicated jargon.",
  },
  {
    icon: FileText,
    title: "Generate Complaints",
    description: "Ready-to-use complaint letters in English, Urdu, and Roman Urdu — copy or download instantly.",
  },
  {
    icon: BookOpen,
    title: "Rights Library",
    description: "Browse 50+ civic issues across 10 categories — from NADRA to women's rights.",
  },
];

const steps = [
  { step: "1", title: "Describe Your Problem", desc: "Type your issue in any language you prefer" },
  { step: "2", title: "Get Clear Guidance", desc: "Receive rights, steps, and authority information" },
  { step: "3", title: "Take Action", desc: "Use the complaint draft to file your case" },
];

const faqs = [
  {
    q: "Is HaqAI a lawyer or legal service?",
    a: "No. HaqAI provides civic guidance and information to help you understand your rights and navigate government procedures. For complex legal matters, please consult a qualified lawyer.",
  },
  {
    q: "Does HaqAI work without internet?",
    a: "HaqAI requires internet to run. However, it works in local mode without an OpenAI API key, using our built-in knowledge base.",
  },
  {
    q: "Which languages are supported?",
    a: "English, Urdu (اردو), and Roman Urdu. You can ask questions in any of these languages and receive responses in the same language.",
  },
  {
    q: "Is my data stored?",
    a: "No. Your conversations are not stored on our servers. Each session is processed in real-time and not saved.",
  },
  {
    q: "How accurate is the information?",
    a: "Verified responses come from our curated knowledge base of Pakistani civic procedures. General guidance is marked clearly so you know the confidence level.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-haq-blue via-haq-blue to-haq-green-dark text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="container relative mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
              <Scale className="h-4 w-4" />
              AI-Powered Civic Rights for Pakistan
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
              Know Your <span className="text-green-300">Haq</span>.
              <br />
              Claim Your Rights.
            </h1>
            <p className="mb-8 text-lg text-blue-100 md:text-xl">
              HaqAI helps Pakistani citizens understand their rights, find the right
              government office, and generate formal complaints — in simple language
              everyone can understand.
            </p>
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

      {/* Problem */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-haq-blue">The Problem</h2>
            <p className="text-lg text-gray-600">
              Millions of Pakistanis face daily challenges with government services —
              without knowing their rights or where to complain.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: AlertCircle, title: "Don't Know Rights", desc: "Citizens accept unfair treatment because legal information is inaccessible" },
              { icon: HelpCircle, title: "Don't Know Procedure", desc: "Complex bureaucratic processes discourage people from seeking justice" },
              { icon: Users, title: "Don't Know Authority", desc: "People waste time visiting wrong offices and departments" },
            ].map((item) => (
              <Card key={item.title} className="border-red-100 bg-red-50/50">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <item.icon className="mb-3 h-10 w-10 text-red-500" />
                  <h3 className="mb-2 font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-haq-blue">How It Works</h2>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-haq-green text-xl font-bold text-white">
                  {s.step}
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-haq-blue">Features</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} className="transition-shadow hover:shadow-md">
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

      {/* Impact */}
      <section className="bg-haq-green py-16 text-white md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">Our Impact Vision</h2>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            {[
              { num: "50+", label: "Civic Issues Covered" },
              { num: "10", label: "Service Categories" },
              { num: "3", label: "Languages Supported" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold">{stat.num}</div>
                <div className="mt-2 text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {[
              "Reduce corruption by empowering citizens with information",
              "Save time by directing people to the right authority",
              "Increase accountability through formal complaint generation",
              "Build trust in public institutions through transparency",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-200" />
                <span className="text-green-50">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-2xl px-4">
          <h2 className="mb-8 text-center text-3xl font-bold text-haq-blue">
            Frequently Asked Questions
          </h2>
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
          <h2 className="mb-4 text-3xl font-bold text-haq-blue">
            Ready to Know Your Rights?
          </h2>
          <p className="mb-8 text-gray-600">
            Describe your problem and get practical guidance in seconds.
          </p>
          <Button asChild size="lg">
            <Link href="/ask">
              Start Now — It&apos;s Free <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
