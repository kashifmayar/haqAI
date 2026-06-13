import { AlertCircle } from "lucide-react";
import { DISCLAIMER } from "@/lib/constants";

interface DisclaimerProps {
  className?: string;
  compact?: boolean;
}

export function Disclaimer({ className = "", compact = false }: DisclaimerProps) {
  return (
    <div
      className={`flex gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900 ${className}`}
      role="note"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden />
      <p className={compact ? "text-xs leading-relaxed" : "text-sm leading-relaxed"}>
        {DISCLAIMER}
      </p>
    </div>
  );
}
