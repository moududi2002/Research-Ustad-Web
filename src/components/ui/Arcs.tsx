import { cn } from "@/lib/cn";

/** The two sweeping curves of the emblem, enlarged and cropped as a quiet backdrop. */
export default function Arcs({ className }: { className?: string }) {
  return (
    <svg viewBox="-205 -205 410 410" aria-hidden className={cn("pointer-events-none absolute", className)}>
      <g fill="currentColor">
        <path d="M-150-132A200 200 0 0 0-7 200V118A236 236 0 0 1-150-132Z" />
        <path d="M150-132A200 200 0 0 1 7 200V118A236 236 0 0 0 150-132Z" />
        <path d="M-164-28A166 166 0 0 1 164-28A176 176 0 0 0-164-28Z" />
      </g>
    </svg>
  );
}
