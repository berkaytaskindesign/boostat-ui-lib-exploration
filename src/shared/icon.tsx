import { HugeiconsIcon } from "@hugeicons/react";
import type { ComponentProps } from "react";

type IconProps = Omit<ComponentProps<typeof HugeiconsIcon>, "icon"> & {
  icon: ComponentProps<typeof HugeiconsIcon>["icon"];
};

export function Icon({
  size = 18,
  color = "currentColor",
  strokeWidth = 1.75,
  ...props
}: IconProps) {
  return (
    <HugeiconsIcon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      {...props}
    />
  );
}
