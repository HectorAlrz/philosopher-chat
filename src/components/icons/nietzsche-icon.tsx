import type { SVGProps } from "react";

export function NietzscheIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M18 15s-2-4-6-4-6 4-6 4" />
      <path d="M18.5 14.5C18.5 14.5 19 18 12 18s-6.5-3.5-6.5-3.5" />
    </svg>
  );
}
