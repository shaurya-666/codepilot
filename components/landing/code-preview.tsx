import { codeToTokens } from "shiki";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const sampleCode = `def calculate_total(items, discount):
    total = 0

    for item in items:
        total += item["price"] * item["quantity"]

    final_price = total - discount
    return final_price`;

export default async function CodePreview() {
  const { tokens } = await codeToTokens(sampleCode, {
    lang: "python",
    theme: "github-dark",
  });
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
          <div className="min-h-80 min-w-0 overflow-x-auto p-6">
            <pre className="font-mono text-sm leading-7">
              <code>
                {tokens.map((line, lineIndex) => (
                  <span key={lineIndex} className="block">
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

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Run a review to detect bugs, improve performance, and get
              actionable suggestions.
            </p>
          </div>
        </div>

        <footer className="flex items-center justify-between border-t border-border bg-card px-4 py-3">
          <span className="text-sm text-muted-foreground">Ready to review</span>

          <Button>
            <Play className="size-4" aria-hidden="true" />
            Review Code
          </Button>
        </footer>
      </div>
    </section>
  );
}
