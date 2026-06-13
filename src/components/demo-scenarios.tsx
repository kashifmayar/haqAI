"use client";

import Link from "next/link";
import { DEMO_SCENARIOS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

interface DemoScenariosProps {
  onSelect?: (message: string) => void;
  linkMode?: boolean;
  title?: string;
}

export function DemoScenarios({
  onSelect,
  linkMode = false,
  title = "Try a demo scenario:",
}: DemoScenariosProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <div className="flex flex-wrap gap-2">
        {DEMO_SCENARIOS.map((scenario) => {
          const Icon = scenario.icon;
          const href = `/ask?q=${encodeURIComponent(scenario.message)}`;

          if (linkMode) {
            return (
              <Button
                key={scenario.id}
                asChild
                variant="outline"
                size="sm"
                className="gap-2 border-haq-green/30 hover:bg-haq-green-light hover:text-haq-green"
              >
                <Link href={href}>
                  <Icon className="h-4 w-4" />
                  {scenario.label}
                </Link>
              </Button>
            );
          }

          return (
            <Button
              key={scenario.id}
              variant="outline"
              size="sm"
              onClick={() => onSelect?.(scenario.message)}
              className="gap-2 border-haq-green/30 hover:bg-haq-green-light hover:text-haq-green"
            >
              <Icon className="h-4 w-4" />
              {scenario.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
