import { PROBLEMS_WE_SOLVE } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export function ProblemsWeSolve() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-haq-blue">Real Problems We Solve</h2>
          <p className="text-lg text-gray-600">
            HaqAI is not a generic chatbot. We focus on the everyday civic struggles
            Pakistani citizens face — and show you exactly what to do next.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS_WE_SOLVE.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.id}
                className="group border-gray-100 transition-all hover:border-haq-green/30 hover:shadow-lg"
              >
                <CardHeader className="pb-2">
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-haq-green-light text-haq-green transition-colors group-hover:bg-haq-green group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg text-haq-blue">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-gray-900">The Problem</p>
                    <p className="text-gray-600">{item.problem}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Why It Matters</p>
                    <p className="text-gray-600">{item.whyItMatters}</p>
                  </div>
                  <div className="rounded-lg bg-haq-green-light/50 p-3">
                    <p className="flex items-center gap-1 font-medium text-haq-green-dark">
                      <ArrowRight className="h-4 w-4" />
                      How HaqAI Helps
                    </p>
                    <p className="mt-1 text-gray-700">{item.howHaqAIHelps}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
