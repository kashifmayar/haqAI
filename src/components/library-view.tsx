"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, BookOpen, ChevronRight, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CATEGORY_ICONS } from "@/lib/constants";
import type { KnowledgeRecord, Category } from "@/lib/types";

interface LibraryViewProps {
  initialRecords: KnowledgeRecord[];
  initialCategories: Category[];
}

export function LibraryView({ initialRecords, initialCategories }: LibraryViewProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");

  const filtered = useMemo(() => {
    let result = initialRecords;
    if (selectedCategory !== "all") {
      result = result.filter((r) => r.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.issue.toLowerCase().includes(q) ||
          r.citizen_right.toLowerCase().includes(q) ||
          r.keywords.some((k) => k.toLowerCase().includes(q)) ||
          r.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [initialRecords, search, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    initialRecords.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return counts;
  }, [initialRecords]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center animate-fade-in">
        <h1 className="mb-2 text-3xl font-bold text-haq-blue md:text-4xl">Rights Library</h1>
        <p className="text-gray-600">
          Browse{" "}
          <span className="font-semibold text-haq-green">{initialRecords.length}</span> civic
          issues across{" "}
          <span className="font-semibold text-haq-green">{initialCategories.length}</span>{" "}
          categories
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Helping citizens know their rights and what to do next.
        </p>
      </div>

      <div className="mb-6">
        <div className="relative mx-auto max-w-xl">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search passport, salary, NADRA, police..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
            aria-label="Search rights library"
          />
        </div>
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
            selectedCategory === "all"
              ? "bg-haq-green text-white shadow-sm"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          All ({initialRecords.length})
        </button>
        {initialCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              selectedCategory === cat
                ? "bg-haq-green text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {CATEGORY_ICONS[cat]} {cat} ({categoryCounts[cat] || 0})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-gray-400">
          <BookOpen className="mx-auto mb-4 h-12 w-12 opacity-40" />
          <p className="text-lg font-medium text-gray-600">No records found</p>
          <p className="mt-1 text-sm">Try a different search or category filter.</p>
          <Button asChild variant="outline" className="mt-4">
            <Link href="/ask">
              <MessageSquare className="mr-2 h-4 w-4" />
              Ask HaqAI instead
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((record, i) => (
            <Link
              key={record.id}
              href={`/library/${record.id}`}
              className="animate-fade-in"
              style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
            >
              <Card className="group h-full border-gray-100 transition-all hover:border-haq-green/30 hover:shadow-md">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {CATEGORY_ICONS[record.category]} {record.category}
                    </Badge>
                    <ChevronRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-haq-green" />
                  </div>
                  <CardTitle className="text-base leading-snug group-hover:text-haq-blue">
                    {record.issue}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-2 text-sm text-gray-600">{record.citizen_right}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {record.keywords.slice(0, 3).map((kw) => (
                      <Badge key={kw} variant="outline" className="text-xs">
                        {kw}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
