import type { SVGProps } from "react";

export function PlatoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 21h16" />
      <path d="M6 18h12" />
      <path d="M8 15h8" />
      <path d="M6 15V6" />
      <path d="M18 15V6" />
      <path d="M4 6h16" />
      <path d="M9 6V3c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v3" />
    </svg>
  );
}
