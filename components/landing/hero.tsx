import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import LightRays from "@/components/backgrounds/LightRays";
import Particles from "@/components/backgrounds/Particles";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden mx-auto flex max-w-7xl flex-col items-center bg-radial-[ellipse_50%_45%_at_50%_40%] from-primary/20 to-transparent px-6 py-24 text-center md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-20">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ff3333"
          raysSpeed={0.6}
          lightSpread={0.8}
          rayLength={2.5}
          followMouse={true}
          mouseInfluence={0.3}
          glow={0.5}
          opacity={0.75}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Particles
          particleCount={80}
          particleColors={["#ffffff", "#ff3333"]}
          particleBaseSize={90}
          speed={0.05}
          opacity={0.35}
          glow={0.3}
          twinkle={0.4}
          moveParticlesOnHover={false}
          clickBurst={false}
          pixelRatio={1}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
      linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
    `,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 50% 50% at 50% 40%, black 20%, transparent 100%)",
        }}
      />
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700">
        <Sparkles className="size-4 text-foreground" aria-hidden="true" />
        AI-Powered Code Reviews
      </div>
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl motion-safe:fade-up motion-safe:delay-150">
        Better code.
        <span className="block text-primary">Fewer bugs.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl motion-safe:fade-up motion-safe:delay-300">
        AI-powered code reviews that help you catch bugs, improve code quality,
        and ship with confidence.
      </p>
      <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row motion-safe:fade-up motion-safe:delay-450">
        <Button size="lg" className="h-12 px-6 text-base">
          Get Started
          <ArrowRight
            className="size-5 transition-transform duration-200 ease-out motion-safe:group-hover/button:translate-x-1"
            aria-hidden="true"
          />
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="h-12 px-6 text-base"
          render={<a href="#demo" />}
          nativeButton={false}
        >
          <Play className="size-4" aria-hidden="true" />
          View Demo
        </Button>
      </div>
    </section>
  );
}
