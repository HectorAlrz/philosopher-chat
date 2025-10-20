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

interface PhilosopherSelectorProps {
  philosophers: Philosopher[];
  selectedPhilosopher: Philosopher;
  onSelect: (philosopher: Philosopher) => void;
}

export function PhilosopherSelector({
  philosophers,
  selectedPhilosopher,
  onSelect,
}: PhilosopherSelectorProps) {
  return (
    <div className="flex justify-center items-center gap-2 flex-wrap">
      <TooltipProvider>
        {philosophers.map((philosopher) => (
          <Tooltip key={philosopher.id}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex flex-col h-20 w-20 p-2 gap-1 rounded-lg transition-all duration-200",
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
            </TooltipTrigger>
            <TooltipContent>
              <p>{philosopher.name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </div>
  );
}
