"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { ArrowLeft, Shield, Building2, FileText, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { KnowledgeRecord } from "@/lib/types";

export default function RecordDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [record, setRecord] = useState<KnowledgeRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/knowledge?id=${id}`)
      .then((r) => r.json())
      .then((data) => {
        setRecord(data.record || null);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="container mx-auto px-4 py-20 text-center text-gray-400">Loading...</div>;
  }

  if (!record) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500">Record not found.</p>
        <Button asChild className="mt-4">
          <Link href="/library">Back to Library</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/library">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Library
        </Link>
      </Button>

      <Badge variant="secondary" className="mb-3">{record.category}</Badge>
      <h1 className="mb-6 text-3xl font-bold text-haq-blue">{record.issue}</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Shield className="h-5 w-5 text-haq-green" /> Your Right
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">{record.citizen_right}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <ListChecks className="h-5 w-5 text-haq-green" /> Official Process
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">{record.official_process}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Building2 className="h-5 w-5 text-haq-blue" /> Responsible Authority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium text-haq-blue">{record.authority}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5 text-haq-green" /> How to Complain
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">{record.complaint_process}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Sample Complaint</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm text-gray-800">
              {record.sample_complaint}
            </pre>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-2">
          {record.keywords.map((kw) => (
            <Badge key={kw} variant="outline">{kw}</Badge>
          ))}
        </div>

        <Button asChild size="lg" className="w-full">
          <Link href={`/ask`}>Ask HaqAI About This Issue</Link>
        </Button>
      </div>
    </div>
  );
}
