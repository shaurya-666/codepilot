import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black bg-radial-[ellipse_65%_90%_at_50%_100%] from-primary/20 to-transparent px-6 py-20 text-center md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
      linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
    `,
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 70% 100% at 50% 100%, black 20%, transparent 100%)",
          }}
        />
        <h2 className="relative text-4xl font-bold tracking-tight md:text-5xl">
          Ready to write <span className="text-primary">cleaner code?</span>
        </h2>
        <p className="relative mt-4 text-lg text-muted-foreground">
          Let AI catch the issues you might miss.
        </p>
        <Button size="lg" className="relative mt-8 h-12 px-6 text-base">
          Get Started
          <ArrowRight
            className="size-5 transition-transform duration-200 ease-out motion-safe:group-hover/button:translate-x-1"
            aria-hidden="true"
          />
        </Button>
      </div>
    </section>
  );
}
