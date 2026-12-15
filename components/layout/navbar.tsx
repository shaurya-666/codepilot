"use client";

import { useEffect, useState } from "react";
import { CodeXml, Menu, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Dialog } from "@base-ui/react/dialog";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 48rem)");

    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);
  return (
    <Dialog.Root open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <CodeXml className="size-7 text-primary" aria-hidden="true" />
            <span className="text-xl font-bold tracking-tight">CodePilot</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost">Sign In</Button>
            <Button>Get Started</Button>
          </div>
          <Dialog.Trigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open navigation menu"
              />
            }
          >
            <Menu className="size-5" />
          </Dialog.Trigger>
        </nav>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]" />

          <Dialog.Popup className="fixed inset-y-0 right-0 z-50 w-4/5 max-w-sm overflow-y-auto overscroll-contain border-l border-border bg-background p-6 transition-transform duration-300 ease-in-out data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full motion-reduce:transition-none">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-xl font-bold tracking-tight">
                CodePilot
              </Dialog.Title>

              <Dialog.Close
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close navigation menu"
                  />
                }
              >
                <X className="size-5" />
              </Dialog.Close>
            </div>
            <nav className="mt-8 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
              <Button variant="outline" size="lg">
                Sign In
              </Button>
              <Button size="lg">Get Started</Button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </header>
    </Dialog.Root>
  );
}
