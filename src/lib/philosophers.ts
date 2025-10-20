import type { FunctionComponent, SVGProps } from "react";
import {
  PlatoIcon,
  NietzscheIcon,
  SunTzuIcon,
  DeBeauvoirIcon,
} from "@/components/icons";

export interface Philosopher {
  id: string;
  name: string;
  bio: string;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
}

export const philosophers: Philosopher[] = [
  {
    id: "plato",
    name: "Plato",
    bio: "An unexamined life is not worth living. Let us reason together.",
    icon: PlatoIcon,
  },
  {
    id: "nietzsche",
    name: "Nietzsche",
    bio: "He who has a why to live can bear almost any how. What is your 'why'?",
    icon: NietzscheIcon,
  },
  {
    id: "sun-tzu",
    name: "Sun Tzu",
    bio: "The supreme art of war is to subdue the enemy without fighting. Let us discuss strategy.",
    icon: SunTzuIcon,
  },
  {
    id: "de-beauvoir",
    name: "Simone de Beauvoir",
    bio: "I am incapable of conceiving infinity, and yet I do not accept finity. Let us explore the human condition.",
    icon: DeBeauvoirIcon,
  },
];
