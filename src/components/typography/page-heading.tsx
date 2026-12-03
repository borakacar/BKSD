import { cn } from "@/lib/utils";

/** The single <h1> of a page. Use it exactly once per route. */
export function PageHeading({
  className,
  ...props
}: React.ComponentProps<"h1">) {
  return (
    <h1
      className={cn("max-w-3xl text-display text-balance", className)}
      {...props}
    />
  );
}
