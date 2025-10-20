"use client";

import { useState } from "react";
import type { Philosopher } from "@/lib/philosophers";
import { philosophers } from "@/lib/philosophers";
import { PhilosopherSelector } from "@/components/philosopher-selector";
import { ChatView } from "@/components/chat-view";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [selectedPhilosopher, setSelectedPhilosopher] = useState<Philosopher>(
    philosophers[0]
  );

  return (
    <div className="flex flex-col h-full bg-background text-foreground">
      <header className="p-4 border-b border-border flex-shrink-0">
        <h1 className="text-2xl font-headline text-center font-bold text-primary">
          PhilosopherChat
        </h1>
        <p className="text-center text-muted-foreground">
          Engage in dialogue with the great thinkers of history
        </p>
      </header>

      <main className="flex-grow container mx-auto p-2 sm:p-4">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4 h-full">
          <div className="hidden lg:flex flex-col gap-4">
            <PhilosopherSelector
              philosophers={philosophers}
              selectedPhilosopher={selectedPhilosopher}
              onSelect={setSelectedPhilosopher}
            />
          </div>
          <Card className="flex-grow flex flex-col h-full">
             <div className="lg:hidden p-4 border-b">
                 <PhilosopherSelector
                    philosophers={philosophers}
                    selectedPhilosopher={selectedPhilosopher}
                    onSelect={setSelectedPhilosopher}
                    isMobile={true}
                 />
             </div>
            <CardContent className="p-0 flex-grow flex flex-col">
              <ChatView
                key={selectedPhilosopher.id}
                philosopher={selectedPhilosopher}
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
