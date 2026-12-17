"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Paste your code",
    description: "Paste your code into the editor and select your language.",
  },
  {
    number: "02",
    title: "Get AI feedback",
    description:
      "AI analyzes your code for bugs, vulnerabilities, and improvements.",
  },
  {
    number: "03",
    title: "Apply fixes",
    description: "Review suggestions and apply fixes to improve your code.",
  },
];

export default function HowItWorks() {
  const timelineRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          timeline.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(timeline);

    return () => observer.disconnect();
  }, []);
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
    >
      <div className="mb-14 text-center">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          How it <span className="text-primary">works.</span>
        </h2>

        <p className="mt-4 text-lg text-muted-foreground">
          From code to actionable feedback in three simple steps.
        </p>
      </div>
      <ol
        ref={timelineRef}
        className="group relative grid gap-12 md:grid-cols-3
        relative grid gap-12 md:grid-cols-3
    md:before:absolute md:before:top-8
    md:before:inset-x-[calc(16.667%-1rem)]
    md:before:h-px md:before:bg-primary
    md:before:shadow-[0_0_12px_#ff3333]
    md:before:origin-left
    motion-safe:md:before:scale-x-0
    motion-safe:md:before:transition-transform
    motion-safe:md:before:duration-1500
    motion-safe:md:before:ease-in-out
    motion-safe:md:data-[visible=true]:before:scale-x-100"
      >
        {steps.map((step, index) => (
          <li key={step.number} className="relative text-center">
            <div
              style={{ transitionDelay: `${index * 750}ms` }}
              className="mx-auto mb-6 flex size-16 items-center justify-center
    rounded-full border border-primary/40 bg-background
    text-xl font-bold text-primary
    motion-safe:transition-all motion-safe:duration-500
motion-reduce:transition-none
    group-data-[visible=true]:border-primary
    group-data-[visible=true]:shadow-[0_0_25px_#ff333350]"
            >
              {step.number}
            </div>

            <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>

            <p className="text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
