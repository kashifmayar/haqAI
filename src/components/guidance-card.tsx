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
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CivicGuidance } from "@/lib/types";
import { copyToClipboard, downloadText } from "@/lib/utils";

interface GuidanceCardProps {
  guidance: CivicGuidance;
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
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={confidenceVariant[guidance.confidenceLevel]}>
          {guidance.confidenceLevel === "verified" ? "✓ Verified from Knowledge Base" : guidance.confidenceLevel === "general" ? "General Guidance" : "Limited Information"}
        </Badge>
        <Badge variant={severityColors[guidance.analysis.severity] as "urgent"}>
          {guidance.analysis.severity.toUpperCase()} Priority
        </Badge>
        <Badge variant="secondary">{guidance.analysis.department}</Badge>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Info className="h-5 w-5 text-haq-green" />
            Situation Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{guidance.situationSummary}</p>
        </CardContent>
      </Card>

      <Card>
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
                <span className="mt-1 text-haq-green">•</span>
                <span>{right}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <ListChecks className="h-5 w-5 text-haq-green" />
            Recommended Action
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            {guidance.recommendedAction.map((step, i) => (
              <li key={i} className="flex gap-3 text-gray-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-haq-green text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card>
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

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            Complaint Procedure
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2">
            {guidance.complaintProcedure.map((step, i) => (
              <li key={i} className="flex gap-2 text-gray-700">
                <span className="font-medium text-haq-green">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5 text-haq-green" />
            Complaint Draft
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
                  <div className="rounded-lg bg-gray-50 p-4">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-gray-800" dir={lang === "urdu" ? "rtl" : "ltr"}>
                      {text}
                    </pre>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopy(text, lang)}
                    >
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
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-500">Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {guidance.sources.map((source) => (
                <Badge key={source.id} variant="outline" className="text-xs">
                  {source.category}: {source.issue.slice(0, 40)}...
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
