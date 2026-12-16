import { Bug, CodeXml, Gauge, ShieldCheck, Wrench, Braces } from "lucide-react";
import TiltCard from "@/components/ui/tilt-card";
import {
  siPython,
  siJavascript,
  siTypescript,
  siGo,
  siRust,
  siCplusplus,
} from "simple-icons";

const languages = [
  siPython,
  siJavascript,
  siTypescript,
  siGo,
  siRust,
  siCplusplus,
];

const features = [
  {
    icon: Bug,
    title: "Bug Detection",
    description: "Catch potential bugs before they reach production.",
  },
  {
    icon: CodeXml,
    title: "Code Quality",
    description: "Improve readability, maintainability, and consistency.",
  },
  {
    icon: Gauge,
    title: "Performance",
    description: "Identify bottlenecks and unnecessary computations.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    description: "Identify potential vulnerabilities and unsafe practices.",
  },
  {
    icon: Wrench,
    title: "Smart Fixes",
    description: "Get actionable suggestions with corrected code examples.",
  },
  {
    icon: Braces,
    title: "Multiple Languages",
    description: "Review code across popular programming languages.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
    >
      <div className="mb-14 text-center">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          Built for <span className="text-primary">developers.</span>
        </h2>

        <p className="mt-4 text-lg text-muted-foreground">
          Everything you need to write cleaner, safer, and more efficient code.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <TiltCard
            key={feature.title}
            className="lg:first:col-span-2 lg:last:col-span-3"
          >
            <feature.icon
              className="mb-5 size-7 text-primary"
              aria-hidden="true"
            />
            <h3 className="text-xl font-semibold">{feature.title}</h3>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
            {feature.title === "Bug Detection" && (
              <div className="mt-6 overflow-hidden rounded-xl border border-border bg-background">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />

                  <span className="ml-2 font-mono text-xs text-muted-foreground">
                    user.py
                  </span>
                </div>

                <div className="relative overflow-hidden p-4 font-mono text-sm leading-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-primary shadow-[0_0_12px_#ff3333] motion-safe:animate-[scan_3s_linear_infinite] motion-reduce:hidden"
                  />
                  <div>
                    <span className="text-purple-400">def</span>{" "}
                    <span className="text-blue-400">get_user</span>(user):
                  </div>
                  <div className="border-l-2 border-red-500 bg-red-500/10 pl-6 text-red-400">
                    return user["name"]
                  </div>
                </div>
              </div>
            )}

            {feature.title === "Code Quality" && (
              <div data-animate className="relative mx-auto mt-6 size-36">
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    className="text-border"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="100"
                    strokeDashoffset="8"
                    className="text-primary motion-safe:animate-[fill-ring_1.5s_ease-out_both] motion-safe:[animation-play-state:paused] motion-safe:group-data-[visible=true]:[animation-play-state:running]"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">92%</span>
                  <span className="text-xs text-muted-foreground">Quality</span>
                </div>
              </div>
            )}
            {feature.title === "Performance" && (
              <div data-animate className="mt-6">
                <svg
                  viewBox="0 0 300 120"
                  className="w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="performanceGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#ff3333" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#ff3333" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M0 100 C30 100 40 55 75 75 S120 95 150 55 S200 75 230 40 S270 50 300 15 L300 120 L0 120 Z"
                    fill="url(#performanceGradient)"
                    className="motion-safe:opacity-0 motion-safe:transition-opacity motion-safe:duration-1500 motion-safe:group-data-[visible=true]:opacity-100"
                  />
                  <path
                    d="M0 100 C30 100 40 55 75 75 S120 95 150 55 S200 75 230 40 S270 50 300 15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="100"
                    className="text-primary drop-shadow-[0_0_6px_#ff3333] motion-safe:[stroke-dashoffset:100] motion-safe:transition-[stroke-dashoffset] motion-safe:duration-1500 motion-safe:ease-out motion-safe:group-data-[visible=true]:[stroke-dashoffset:0]"
                  />
                </svg>
              </div>
            )}
            {feature.title === "Security" && (
              <div
                data-animate
                className="relative mt-6 flex h-36 items-center justify-center"
                aria-hidden="true"
              >
                <div className="absolute size-36 rounded-full border border-primary/10" />
                <div className="absolute size-28 rounded-full border border-primary/20" />
                <div className="absolute size-20 rounded-full border border-primary/30 bg-primary/5" />

                <ShieldCheck
                  strokeWidth={1.5}
                  className="size-12 text-primary drop-shadow-[0_0_15px_#ff333380] motion-safe:scale-75 motion-safe:opacity-0 motion-safe:transition-all motion-safe:duration-700 motion-safe:group-data-[visible=true]:scale-100 motion-safe:group-data-[visible=true]:opacity-100"
                />
              </div>
            )}
            {feature.title === "Smart Fixes" && (
              <div
                data-animate
                className="mt-6 overflow-hidden rounded-xl border border-border bg-background font-mono text-xs"
              >
                <div className="border-b border-border px-4 py-3 text-muted-foreground">
                  cart.py
                </div>

                <div className="bg-red-500/10 px-4 py-3 text-red-400">
                  - total - discount
                </div>

                <div className="bg-green-500/10 px-4 py-3 text-green-400 motion-safe:opacity-0 motion-safe:transition-opacity motion-safe:delay-500 motion-safe:duration-700 motion-safe:group-data-[visible=true]:opacity-100">
                  + max(0, total - discount)
                </div>
              </div>
            )}
            {feature.title === "Multiple Languages" && (
              <div className="mt-6 flex flex-wrap gap-3">
                {languages.map((language) => (
                  <div
                    key={language.slug}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background px-5 py-3 text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:text-foreground motion-safe:hover:-translate-y-1"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5"
                      fill={
                        language.slug === "rust"
                          ? "#F74C00"
                          : `#${language.hex}`
                      }
                      aria-hidden="true"
                    >
                      <path d={language.path} />
                    </svg>

                    <span className="text-sm font-medium">
                      {language.title}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
