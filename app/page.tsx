import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main>
      <h1>CodePilot</h1>
      <p className="text-muted-foreground">
        AI-powered code review assistant.
      </p>
      <Button>Review Code</Button>
    </main>
  );
}