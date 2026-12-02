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
    variant="secondary"
    size="icon"
    className={cn(
      "rounded-xl",
      active && "bg-zinc-900 hover:bg-zinc-900 hover:text-white text-zinc-100",
      className
    )}
    onMouseDown={(e) => e.preventDefault()}
    {...props}
  >
    {icon ?? children}
  </Button>
);

export default ToolButton
