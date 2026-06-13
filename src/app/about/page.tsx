import Link from "next/link";
import {
  Scale,
  Target,
  Heart,
  Users,
  Globe,
  Code,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-haq-green text-white">
            <Scale className="h-8 w-8" />
          </div>
          <h1 className="mb-4 text-4xl font-bold text-haq-blue">About HaqAI</h1>
          <p className="text-lg text-gray-600">
            Empowering Pakistani citizens with practical civic guidance
          </p>
        </div>

        <div className="mb-12 space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-haq-green" />
                <h2 className="text-xl font-semibold">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                HaqAI was built to bridge the gap between Pakistani citizens and the
                information they need to exercise their rights. We believe every citizen
                deserves to know their rights, understand government procedures, and have
                the tools to hold institutions accountable — without needing a lawyer or
                insider connections.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Users className="h-5 w-5 text-haq-blue" />
                <h2 className="text-xl font-semibold">Who We Serve</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Ordinary Pakistani citizens — students, workers, parents, shopkeepers,
                and anyone who has ever felt helpless dealing with government departments,
                police, employers, or utility companies. HaqAI speaks your language,
                literally and figuratively.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Globe className="h-5 w-5 text-haq-green" />
                <h2 className="text-xl font-semibold">Impact Vision</h2>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• Reduce corruption by making procedures transparent</li>
                <li>• Save citizens time and money navigating bureaucracy</li>
                <li>• Increase formal complaints and institutional accountability</li>
                <li>• Build digital civic literacy across Pakistan</li>
                <li>• Support women and vulnerable groups with targeted resources</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Code className="h-5 w-5 text-haq-blue" />
                <h2 className="text-xl font-semibold">Technology</h2>
              </div>
              <p className="mb-4 text-gray-700 leading-relaxed">
                HaqAI combines a curated knowledge base of 50+ Pakistani civic issues
                with AI-powered guidance (GPT-4o) and a local fallback mode that works
                without any API key. Built with Next.js 15, TypeScript, and a RAG
                architecture designed for easy scaling to vector databases.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Next.js 15", "TypeScript", "OpenAI GPT-4o", "RAG", "Tailwind CSS", "shadcn/ui"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-haq-green-light px-3 py-1 text-xs font-medium text-haq-green-dark"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                <h2 className="text-xl font-semibold">Hackathon Project</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                HaqAI was built as a hackathon MVP to demonstrate how AI can democratize
                access to civic information in Pakistan. This is a starting point — with
                plans to expand coverage, add voice input, integrate with government
                complaint portals, and build a community of citizen advocates.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-xl bg-haq-blue p-8 text-center text-white">
          <h2 className="mb-4 text-2xl font-bold">Ready to Exercise Your Rights?</h2>
          <p className="mb-6 text-blue-100">
            Start a conversation with HaqAI and get practical guidance in seconds.
          </p>
          <Button asChild size="lg" className="bg-white text-haq-blue hover:bg-blue-50">
            <Link href="/ask">
              Ask HaqAI <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
