"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Image as ImageIcon, Video, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

interface SearchInputProps {
  initialQuery: string;
  isExpanded: boolean;
  onExpand: () => void;
  onCollapse: () => void;
}

function SearchInput({ initialQuery, isExpanded, onExpand, onCollapse }: SearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep query in sync with URL
  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (query.trim()) {
      // If there's a search query, add it to URL
      const params = new URLSearchParams();
      params.set("q", query.trim());
      params.set("page", "1");

      if (pathname.startsWith("/images")) {
        router.push(`/images?${params.toString()}`);
      } else if (pathname.startsWith("/videos")) {
        router.push(`/videos?${params.toString()}`);
      } else {
        router.push(`/images?${params.toString()}`);
      }
    } else {
      // If search is empty, navigate without query params
      if (pathname.startsWith("/images")) {
        router.push("/images");
      } else if (pathname.startsWith("/videos")) {
        router.push("/videos");
      } else {
        router.push("/images");
      }
    }

    // Collapse search on mobile after submit
    onCollapse();
  };

  const handleCancel = () => {
    setQuery("");
    onCollapse();

    // Clear search results by navigating to the page without query params
    if (pathname.startsWith("/images")) {
      router.push("/images");
    } else if (pathname.startsWith("/videos")) {
      router.push("/videos");
    }
  };

  // On mobile: show icon button when collapsed, full search when expanded
  // On desktop: always show full search input
  if (!isExpanded) {
    return (
      <div className="ml-auto flex items-center gap-2">
        {/* Mobile: Search icon button */}
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onExpand}
          className="md:hidden"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </Button>

        {/* Desktop: Full search input */}
        <form onSubmit={handleSubmit} className="hidden md:flex relative flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none z-10" />
            <Input
              type="search"
              placeholder="Search images and videos..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-10 text-sm w-full"
              autoComplete="off"
            />
          </div>
          <button type="submit" className="sr-only">
            Search
          </button>
        </form>
      </div>
    );
  }

  // Expanded mobile search (takes full width)
  return (
    <form onSubmit={handleSubmit} className="flex-1 md:hidden">
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2 sm:left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none z-10" />
          <Input
            ref={inputRef}
            type="search"
            placeholder="Search images and videos..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-8 sm:pl-10 pr-8 sm:pr-10 text-sm"
            autoComplete="off"
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCancel}
          className="shrink-0 h-9 px-3"
        >
          <X className="h-4 w-4" />
          <span className="ml-1 hidden xs:inline">Cancel</span>
        </Button>
      </div>
      <button type="submit" className="sr-only">
        Search
      </button>
    </form>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const isImagesActive = pathname.startsWith("/images");
  const isVideosActive = pathname.startsWith("/videos");

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center gap-2 sm:gap-4">
          {/* Logo/Brand - Hidden when search is expanded on mobile */}
          <Link
            href="/"
            className={cn(
              "flex items-center gap-2 font-semibold shrink-0 transition-all duration-200",
              isSearchExpanded && "hidden"
            )}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ImageIcon className="h-5 w-5" />
            </div>
            <span className="hidden sm:inline-block md:inline-block">Vizly</span>
          </Link>

          {/* Navigation Links - Hidden when search is expanded on mobile */}
          <div
            className={cn(
              "flex items-center gap-1 shrink-0 transition-all duration-200",
              isSearchExpanded && "hidden"
            )}
          >
            <Link
              href="/images"
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2 sm:px-3 py-2 text-sm font-medium transition-colors",
                isImagesActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <ImageIcon className="h-4 w-4" />
              <span className="hidden xs:inline-block">Images</span>
            </Link>
            <Link
              href="/videos"
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2 sm:px-3 py-2 text-sm font-medium transition-colors",
                isVideosActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Video className="h-4 w-4" />
              <span className="hidden xs:inline-block">Videos</span>
            </Link>
          </div>

          {/* Search Input with key prop to reset on URL change */}
          <SearchInput
            key={urlQuery}
            initialQuery={urlQuery}
            isExpanded={isSearchExpanded}
            onExpand={() => setIsSearchExpanded(true)}
            onCollapse={() => setIsSearchExpanded(false)}
          />

          {/* Theme Toggle - Hidden when search is expanded on mobile */}
          <div
            className={cn(
              "shrink-0 transition-all duration-200",
              isSearchExpanded && "hidden"
            )}
          >
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
