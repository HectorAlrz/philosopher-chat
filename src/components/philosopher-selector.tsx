"use client";

import type { Philosopher } from "@/lib/philosophers";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

interface PhilosopherSelectorProps {
  philosophers: Philosopher[];
  selectedPhilosopher: Philosopher;
  onSelect: (philosopher: Philosopher) => void;
  isMobile?: boolean;
}

export function PhilosopherSelector({
  philosophers,
  selectedPhilosopher,
  onSelect,
  isMobile = false,
}: PhilosopherSelectorProps) {
  if (isMobile) {
    return (
       <ScrollArea className="w-full whitespace-nowrap">
         <div className="flex space-x-4 pb-4">
            {philosophers.map((philosopher) => (
              <Button
                key={philosopher.id}
                variant="ghost"
                className={cn(
                  "flex-shrink-0 flex flex-col h-20 w-20 p-2 gap-1 rounded-lg transition-all duration-200",
                  selectedPhilosopher.id === philosopher.id
                    ? "bg-accent/20 text-accent-foreground shadow-md ring-2 ring-accent"
                    : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                )}
                onClick={() => onSelect(philosopher)}
                aria-pressed={selectedPhilosopher.id === philosopher.id}
              >
                <philosopher.icon className="w-8 h-8" />
                <span className="text-xs truncate">{philosopher.name}</span>
              </Button>
            ))}
         </div>
         <ScrollBar orientation="horizontal" />
       </ScrollArea>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <h2 className="px-2 text-lg font-headline font-semibold text-primary">Select a Philosopher</h2>
      <TooltipProvider>
        <div className="grid grid-cols-2 gap-2">
        {philosophers.map((philosopher) => (
          <Tooltip key={philosopher.id} delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex flex-col h-24 w-full p-2 gap-1 rounded-lg transition-all duration-200 justify-center",
                  selectedPhilosopher.id === philosopher.id
                    ? "bg-accent/20 text-accent-foreground shadow-md ring-2 ring-accent"
                    : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                )}
                onClick={() => onSelect(philosopher)}
                aria-pressed={selectedPhilosopher.id === philosopher.id}
              >
                <philosopher.icon className="w-10 h-10" />
                <span className="text-sm font-medium truncate">{philosopher.name}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>{philosopher.name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
        </div>
      </TooltipProvider>
    </div>
  );
}
