"use client";

import { useState } from "react";
import {
  Shield,
  ListChecks,
  Building2,
  FileText,
  Copy,
  Check,
  AlertTriangle,
  Info,
  Clock,
  BookMarked,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Disclaimer } from "@/components/disclaimer";
import { SITE } from "@/lib/constants";
import type { CivicGuidance } from "@/lib/types";
import { copyToClipboard, downloadText } from "@/lib/utils";

interface GuidanceCardProps {
  guidance: CivicGuidance;
}

function confidenceLabel(level: CivicGuidance["confidenceLevel"]) {
  switch (level) {
    case "verified":
      return "Verified — Based on civic guidance";
    case "general":
      return "General guidance — Verify with authority";
    case "limited":
      return "Limited information available";
  }
}

export function GuidanceCard({ guidance }: GuidanceCardProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const fullResponse = [
    `SITUATION: ${guidance.situationSummary}`,
    `\nYOUR RIGHTS:\n${guidance.yourRights.map((r) => `• ${r}`).join("\n")}`,
    `\nWHAT TO DO:\n${guidance.recommendedAction.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
    `\nAUTHORITY: ${guidance.relevantAuthority}`,
    `\nCOMPLAINT GUIDANCE:\n${guidance.complaintProcedure.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
    `\nCOMPLAINT DRAFT (English):\n${guidance.complaintDraft.english}`,
  ].join("\n");

  const confidenceVariant = {
    verified: "verified" as const,
    general: "general" as const,
    limited: "limited" as const,
  };

  const severityColors = {
    low: "outline",
    medium: "general",
    high: "urgent",
    urgent: "urgent",
  };

  return (
    <div className="space-y-4">
      {/* Trust bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-white p-3 shadow-sm">
        <Badge variant={confidenceVariant[guidance.confidenceLevel]}>
          {confidenceLabel(guidance.confidenceLevel)}
        </Badge>
        <Badge variant="outline" className="gap-1">
          <BookMarked className="h-3 w-3" />
          Based on civic guidance
        </Badge>
        <Badge variant={severityColors[guidance.analysis.severity] as "urgent"}>
          {guidance.analysis.severity.toUpperCase()} priority
        </Badge>
        <Badge variant="secondary">{guidance.analysis.department}</Badge>
        <span className="ml-auto flex items-center gap-1 text-xs text-gray-400">
          <Clock className="h-3 w-3" />
          Updated {SITE.lastUpdated}
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 text-xs"
          onClick={() => handleCopy(fullResponse, "full")}
        >
          {copied === "full" ? (
            <><Check className="h-3 w-3" /> Copied</>
          ) : (
            <><Copy className="h-3 w-3" /> Copy all</>
          )}
        </Button>
      </div>

      <Card className="border-l-4 border-l-haq-green shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Info className="h-5 w-5 text-haq-green" />
            Situation Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="leading-relaxed text-gray-700">{guidance.situationSummary}</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-haq-blue shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Shield className="h-5 w-5 text-haq-green" />
            Your Rights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {guidance.yourRights.map((right, i) => (
              <li key={i} className="flex gap-2 text-gray-700">
                <span className="mt-1 font-bold text-haq-green">•</span>
                <span>{right}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-haq-green shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <ListChecks className="h-5 w-5 text-haq-green" />
            What You Should Do
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            {guidance.recommendedAction.map((step, i) => (
              <li key={i} className="flex gap-3 text-gray-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-haq-green text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Building2 className="h-5 w-5 text-haq-blue" />
            Relevant Authority
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="font-medium text-haq-blue">{guidance.relevantAuthority}</p>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            Complaint Guidance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2">
            {guidance.complaintProcedure.map((step, i) => (
              <li key={i} className="flex gap-2 text-gray-700">
                <span className="font-semibold text-haq-green">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card className="border-haq-green/20 bg-haq-green-light/20 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5 text-haq-green" />
            Ready-to-Copy Complaint
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="english">
            <TabsList className="mb-4">
              <TabsTrigger value="english">English</TabsTrigger>
              <TabsTrigger value="urdu">اردو</TabsTrigger>
              <TabsTrigger value="roman">Roman Urdu</TabsTrigger>
            </TabsList>
            {(["english", "urdu", "roman"] as const).map((lang) => {
              const text =
                lang === "english"
                  ? guidance.complaintDraft.english
                  : lang === "urdu"
                  ? guidance.complaintDraft.urdu
                  : guidance.complaintDraft.romanUrdu;
              return (
                <TabsContent key={lang} value={lang}>
                  <div className="rounded-lg border bg-white p-4">
                    <pre
                      className="whitespace-pre-wrap font-sans text-sm text-gray-800"
                      dir={lang === "urdu" ? "rtl" : "ltr"}
                    >
                      {text}
                    </pre>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleCopy(text, lang)}>
                      {copied === lang ? (
                        <><Check className="h-4 w-4" /> Copied</>
                      ) : (
                        <><Copy className="h-4 w-4" /> Copy</>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadText(text, `complaint-${lang}.txt`)}
                    >
                      Download TXT
                    </Button>
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </CardContent>
      </Card>

      {guidance.sources.length > 0 && (
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {guidance.sources.map((source) => (
                <Badge key={source.id} variant="outline" className="text-xs">
                  {source.category}: {source.issue.slice(0, 45)}
                  {source.issue.length > 45 ? "…" : ""}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Disclaimer compact />
    </div>
  );
}
