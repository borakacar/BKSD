"use client";

import { Checkbox } from "radix-ui";
import { cn } from "@/lib/utils";

/** A round checkbox whose mark is a dot that grows from nothing. */
export function DotCheckbox({
  className,
  ...props
}: React.ComponentProps<typeof Checkbox.Root>) {
  return (
    <Checkbox.Root
      className={cn(
        "flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-input/30 transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=checked]:border-foreground data-[state=checked]:bg-foreground",
        className,
      )}
      {...props}
    >
      {/* Kept mounted so it can also shrink away when unchecked. */}
      <Checkbox.Indicator
        forceMount
        className="size-2 scale-0 rounded-full bg-background transition-[scale] duration-300 ease-out data-[state=checked]:scale-100 motion-reduce:transition-none"
      />
    </Checkbox.Root>
  );
}
