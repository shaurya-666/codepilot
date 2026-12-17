import Navbar from "@/components/layout/navbar";
import Hero from "@/components/landing/hero";
import CodePreview from "@/components/landing/code-preview";
import Features from "@/components/landing/features";
import Particles from "@/components/backgrounds/Particles";
import HowItWorks from "@/components/landing/how-it-works";
import CTA from "@/components/landing/cta";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <div className="relative isolate">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <Particles
              particleCount={320}
              particleSpread={10}
              speed={0.15}
              particleColors={["#ff3333", "#ffffff"]}
              particleBaseSize={150}
              opacity={0.8}
              glow={0.7}
              twinkle={0.5}
              moveParticlesOnHover={true}
              particleHoverFactor={1.5}
              clickBurst={false}
              pixelRatio={1}
            />
          </div>

          <CodePreview />
          <Features />
          <HowItWorks />
          <CTA />
        </div>
      </main>
    </>
  );
}
