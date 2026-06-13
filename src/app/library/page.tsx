"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Search, BookOpen, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { KnowledgeRecord, Category } from "@/lib/types";

const CATEGORY_ICONS: Record<string, string> = {
  "NADRA Services": "🪪",
  "Passport Services": "✈️",
  "Driving License Services": "🚗",
  "Labour Rights": "💼",
  "Consumer Protection": "🛒",
  "Utility Complaints": "⚡",
  "Police Interaction": "🚔",
  "Public Service Complaints": "🏛️",
  "Local Government Services": "🏘️",
  "Women's Rights Resources": "👩",
};

export default function LibraryPage() {
  const [records, setRecords] = useState<KnowledgeRecord[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/knowledge").then((r) => r.json()),
      fetch("/api/knowledge?action=categories").then((r) => r.json()),
    ]).then(([data, catData]) => {
      setRecords(data.records || []);
      setCategories(catData.categories || []);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    let result = records;
    if (selectedCategory !== "all") {
      result = result.filter((r) => r.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.issue.toLowerCase().includes(q) ||
          r.keywords.some((k) => k.toLowerCase().includes(q)) ||
          r.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [records, search, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    records.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return counts;
  }, [records]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold text-haq-blue">Rights Library</h1>
        <p className="text-gray-600">
          Browse {records.length} civic issues across {categories.length} categories
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search issues, keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            selectedCategory === "all"
              ? "bg-haq-green text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          All ({records.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-haq-green text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {CATEGORY_ICONS[cat]} {cat} ({categoryCounts[cat] || 0})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-20 text-center text-gray-400">Loading knowledge base...</div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center text-gray-400">
          <BookOpen className="mx-auto mb-4 h-12 w-12" />
          <p>No records found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((record) => (
            <Link key={record.id} href={`/library/${record.id}`}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {record.category}
                    </Badge>
                    <ChevronRight className="h-4 w-4 shrink-0 text-gray-400" />
                  </div>
                  <CardTitle className="text-base leading-snug">{record.issue}</CardTitle>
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
