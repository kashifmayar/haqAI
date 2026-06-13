"use client";

import { Button } from "@/components/ui/button";
import {
  Plane,
  Shield,
  Briefcase,
  Zap,
  FileWarning,
} from "lucide-react";

export const DEMO_SCENARIOS = [
  {
    id: "passport",
    label: "Passport Delayed",
    icon: Plane,
    message: "My passport application has been delayed for over a month. I applied on January 5th and still haven't received it.",
  },
  {
    id: "police",
    label: "Police Took CNIC",
    icon: Shield,
    message: "A police officer took my CNIC at the station and didn't give me a receipt. What should I do?",
  },
  {
    id: "salary",
    label: "Salary Not Paid",
    icon: Briefcase,
    message: "My employer has not paid my salary for the last two months. I work at a private company in Lahore.",
  },
  {
    id: "electricity",
    label: "Electricity Overbilling",
    icon: Zap,
    message: "My electricity bill is extremely high this month. The meter reading doesn't match what LESCO charged me.",
  },
  {
    id: "nadra",
    label: "NADRA Rejected",
    icon: FileWarning,
    message: "NADRA rejected my CNIC application without giving any reason. How can I appeal?",
  },
];

interface DemoScenariosProps {
  onSelect: (message: string) => void;
}

export function DemoScenarios({ onSelect }: DemoScenariosProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-gray-500">Try a demo scenario:</p>
      <div className="flex flex-wrap gap-2">
        {DEMO_SCENARIOS.map((scenario) => {
          const Icon = scenario.icon;
          return (
            <Button
              key={scenario.id}
              variant="outline"
              size="sm"
              onClick={() => onSelect(scenario.message)}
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
