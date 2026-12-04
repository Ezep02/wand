import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactElement } from "react";

const ToolButton = ({
  active = false,
  className,
  icon,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "variant" | "size"> & {
  active?: boolean;
  icon?: ReactElement;
}) => (
  <Button
    type="button"
    variant="ghost"
    size="icon"
    aria-pressed={active}
    className={cn(
      "rounded-xl text-neutral-400 transition-colors",
      "hover:bg-white/5 hover:text-neutral-100",
      "focus-visible:ring-white/20",
      active && "bg-white/10 text-white hover:bg-white/15",
      className
    )}
    onMouseDown={(e) => e.preventDefault()}
    {...props}
  >
    {icon ?? children}
  </Button>
);

export default ToolButton;
