import { getSiteMetrics } from "@/lib/stats";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, FileText, Globe, Zap } from "lucide-react";

const METRIC_CONFIG = [
  { key: "rightsCategories" as const, label: "Rights Categories Covered", icon: BookOpen },
  { key: "civicIssues" as const, label: "Civic Issues in Library", icon: FileText },
  { key: "languagesSupported" as const, label: "Languages Supported", icon: Globe },
  { key: "demoScenarios" as const, label: "Demo Scenarios", icon: Zap },
];

export function MetricsSection() {
  const metrics = getSiteMetrics();

  return (
    <section className="bg-haq-green py-16 text-white md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-3xl font-bold">Impact at a Glance</h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-green-100">
          Real data from our curated civic knowledge base — built for Pakistani citizens.
        </p>
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {METRIC_CONFIG.map(({ key, label, icon: Icon }) => (
            <Card
              key={key}
              className="border-white/20 bg-white/10 text-white backdrop-blur transition-transform hover:scale-[1.02]"
            >
              <CardContent className="flex flex-col items-center p-6 text-center">
                <Icon className="mb-3 h-8 w-8 text-green-200" />
                <div className="text-4xl font-bold">
                  {key === "languagesSupported" || key === "demoScenarios"
                    ? metrics[key]
                    : `${metrics[key]}+`}
                </div>
                <div className="mt-2 text-sm text-green-100">{label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
