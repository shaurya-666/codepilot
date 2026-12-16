"use client";

import type { ThemedToken } from "shiki";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { LoaderCircle, Play, RotateCcw } from "lucide-react";

type ReviewStatus = "idle" | "reviewing" | "completed" | "fixed";

interface ReviewDemoProps {
  tokens: ThemedToken[][];
  fixedTokens: ThemedToken[][];
}

export default function ReviewDemo({ tokens, fixedTokens }: ReviewDemoProps) {
  const [status, setStatus] = useState<ReviewStatus>("idle");
  const displayedTokens = status === "fixed" ? fixedTokens : tokens;
  useEffect(() => {
    if (status !== "reviewing") return;

    const timer = setTimeout(() => {
      setStatus("completed");
    }, 3000);

    return () => clearTimeout(timer);
  }, [status]);
  return (
    <section id="demo" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
      <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-[0_0_60px_rgba(255,51,51,0.18)]">
        <header className="flex h-12 items-center justify-between border-b border-border bg-card px-4">
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
            </div>

            <div className="h-4 w-px bg-border" />

            <span className="font-mono text-sm text-muted-foreground">
              cart.py
            </span>
          </div>

          <span className="text-xs font-medium text-muted-foreground">
            CodePilot
          </span>
        </header>
        <div className="grid md:grid-cols-[3fr_2fr]">
          <div className="relative min-h-80 min-w-0 overflow-x-auto overflow-y-hidden p-6">
  {status === "reviewing" && (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-primary shadow-[0_0_15px_#ff3333] motion-safe:animate-[scan_3s_linear_forwards] motion-reduce:hidden"
    />
  )}
            <pre className="font-mono text-sm leading-7">
              <code>
                {displayedTokens.map((line, lineIndex) => (
                  <span
                    key={lineIndex}
                    className={`block transition-colors duration-300 ${
                      lineIndex === 6 && status === "completed"
                        ? "bg-red-500/10 shadow-[inset_2px_0_0_#ef4444]"
                        : lineIndex === 6 && status === "fixed"
                          ? "bg-green-500/10 shadow-[inset_2px_0_0_#22c55e]"
                          : ""
                    }`}
                  >
                    <span
                      className="mr-6 inline-block w-6 select-none text-right text-muted-foreground"
                      aria-hidden="true"
                    >
                      {lineIndex + 1}
                    </span>
                    {line.map((token) => (
                      <span key={token.offset} style={{ color: token.color }}>
                        {token.content}
                      </span>
                    ))}
                  </span>
                ))}
              </code>
            </pre>
          </div>

          <div className="min-h-80 min-w-0 border-t border-border p-6 md:border-t-0 md:border-l">
            <div className="flex items-center gap-2">
              <span className="text-xl text-foreground" aria-hidden="true">
                ✦
              </span>
              <h3 className="font-semibold">AI Review</h3>
            </div>

            {status === "completed" ? (
              <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                <span className="text-xs font-medium text-red-400">
                  Warning · Line 7
                </span>

                <h4 className="mt-2 text-sm font-semibold">
                  Negative cart total
                </h4>

                <p className="mt-2 text-sm text-muted-foreground">
                  A discount greater than the cart total can produce a negative
                  price.
                </p>
                <div className="mt-4 rounded-lg border border-green-500/20 bg-green-500/5 p-3">
                  <p className="mb-2 text-xs font-medium text-green-400">
                    Suggested fix
                  </p>

                  <code className="break-words font-mono text-xs text-green-300">
                    final_price = max(0, total - discount)
                  </code>
                </div>

                <Button
                  className="mt-4 w-full"
                  size="sm"
                  onClick={() => setStatus("fixed")}
                >
                  Apply Fix
                </Button>
              </div>
            ) : status === "fixed" ? (
              <div className="mt-4 rounded-lg border border-green-500/20 bg-green-500/5 p-4">
                <h4 className="font-semibold text-green-400">
                  ✓ Fix applied successfully
                </h4>

                <p className="mt-2 text-sm text-muted-foreground">
                  The cart total can no longer fall below zero.
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {status === "reviewing"
                  ? "Analyzing your code for potential issues..."
                  : "Run a review to detect bugs, improve performance, and get actionable suggestions."}
              </p>
            )}
          </div>
        </div>

        <footer className="flex items-center justify-between border-t border-border bg-card px-4 py-3">
          <span className="text-sm text-muted-foreground" role="status">
            {status === "reviewing"
              ? "Analyzing code..."
              : status === "completed"
                ? "1 issue found"
                : status === "fixed"
                  ? "All issues resolved"
                  : "Ready to review"}
          </span>

          <Button
            onClick={() => setStatus("reviewing")}
            disabled={status === "reviewing"}
          >
            {status === "reviewing" ? (
              <>
                <LoaderCircle
                  className="size-4 animate-spin"
                  aria-hidden="true"
                />
                Reviewing...
              </>
            ) : status === "completed" || status === "fixed" ? (
              <>
                <RotateCcw className="size-4" aria-hidden="true" />
                Replay Demo
              </>
            ) : (
              <>
                <Play className="size-4" aria-hidden="true" />
                Review Code
              </>
            )}
          </Button>
        </footer>
      </div>
    </section>
  );
}
