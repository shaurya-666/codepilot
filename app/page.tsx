import Navbar from "@/components/layout/navbar";
import Hero from "@/components/landing/hero";
import CodePreview from "@/components/landing/code-preview";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <CodePreview />
      </main>
    </>
  );
}
