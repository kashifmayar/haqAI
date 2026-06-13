"use client";

import { useState } from "react";
import { FileText, Copy, Check, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ComplaintResponse } from "@/lib/types";
import { copyToClipboard, downloadText } from "@/lib/utils";

export default function ComplaintPage() {
  const [name, setName] = useState("");
  const [issue, setIssue] = useState("");
  const [department, setDepartment] = useState("");
  const [complaint, setComplaint] = useState<ComplaintResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !issue.trim() || !department.trim()) return;

    setLoading(true);
    setComplaint(null);

    try {
      const res = await fetch("/api/complaint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, issue, department }),
      });
      const data = await res.json();
      if (res.ok) setComplaint(data.complaint);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, key: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold text-haq-blue">Complaint Generator</h1>
        <p className="text-gray-600">
          Generate a formal complaint letter in English, Urdu, and Roman Urdu
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-haq-green" />
            Complaint Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <Label htmlFor="name">Your Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Muhammad Ali"
                required
              />
            </div>
            <div>
              <Label htmlFor="department">Department / Authority</Label>
              <Input
                id="department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. NADRA Regional Office Lahore"
                required
              />
            </div>
            <div>
              <Label htmlFor="issue">Describe Your Issue</Label>
              <Textarea
                id="issue"
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                placeholder="Describe what happened and what action you want..."
                rows={4}
                required
              />
            </div>
            <Button type="submit" disabled={loading} className="w-full" size="lg">
              {loading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
              ) : (
                "Generate Complaint"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {complaint && (
        <Card>
          <CardHeader>
            <CardTitle>Your Complaint Letter</CardTitle>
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
                    ? complaint.english
                    : lang === "urdu"
                    ? complaint.urdu
                    : complaint.romanUrdu;
                return (
                  <TabsContent key={lang} value={lang}>
                    <div className="rounded-lg bg-gray-50 p-4">
                      <pre
                        className="whitespace-pre-wrap font-sans text-sm text-gray-800"
                        dir={lang === "urdu" ? "rtl" : "ltr"}
                      >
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
                        <Download className="h-4 w-4" /> Download TXT
                      </Button>
                    </div>
                  </TabsContent>
                );
              })}
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
