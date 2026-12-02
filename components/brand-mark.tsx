import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      data-brand-mark=""
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-7 shrink-0 text-[#2457e5] dark:text-[#8baaff]", className)}
    >
      <use href="/logo.svg#mark" />
    </svg>
  );
}
