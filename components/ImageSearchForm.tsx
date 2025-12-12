"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2 } from "lucide-react";

interface ImageSearchFormProps {
  totalHits?: number;
}

export function ImageSearchForm({ totalHits }: ImageSearchFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) {
      params.set("q", query.trim());
      params.set("page", "1");
    }
    startTransition(() => {
      router.push(`/images?${params.toString()}`);
    });
  };

  return (
    <div className="mb-8">
      <h1 className="mb-4 text-4xl font-bold tracking-tight">Image Search</h1>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for images..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Searching...
            </>
          ) : (
            "Search"
          )}
        </Button>
      </form>
      {totalHits !== undefined && totalHits > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">
          Found {totalHits.toLocaleString()} images
        </p>
      )}
    </div>
  );
}
