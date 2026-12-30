import { Button as ButtonPrimitive } from "@base-ui/react/button";

import chevronLeft from "~/assets/chevron-left.svg";
import menu from "~/assets/menu.svg";
import x from "~/assets/x.svg";
import { cn } from "~/lib/utils";

export type IconButtonIcon = "back" | "close" | "closeLeft" | "menu";

// 화면 여백에 맞춰 아이콘을 누르는 영역의 왼쪽이나 오른쪽 끝에 붙인다.
const ICON: Record<IconButtonIcon, { src: string; side: "left" | "right" }> = {
  back: { src: chevronLeft, side: "left" },
  close: { src: x, side: "right" },
  closeLeft: { src: x, side: "left" },
  menu: { src: menu, side: "right" },
};

interface IconButtonProps extends Omit<ButtonPrimitive.Props, "children"> {
  icon: IconButtonIcon;
  "aria-label": string;
}

export function IconButton({ icon, className, ...props }: IconButtonProps) {
  const { src, side } = ICON[icon];

  return (
    <ButtonPrimitive
      data-slot="icon-button"
      className={cn(
        "group/icon-button relative inline-flex size-12 shrink-0 items-center outline-none select-none disabled:pointer-events-none",
        side === "right" && "justify-end",
        className,
      )}
      {...props}
    >
      {/* 누르는 동안 보이는 원. 아이콘이 가운데에 오도록 영역 밖으로 8 나간다. */}
      <span
        aria-hidden
        className={cn(
          "absolute top-1 size-10 rounded-full group-focus-visible/icon-button:ring-3 group-focus-visible/icon-button:ring-ring/50 group-active/icon-button:bg-pressed",
          side === "left" ? "-left-2" : "-right-2",
        )}
      />
      <img src={src} alt="" className="relative size-6 shrink-0" />
    </ButtonPrimitive>
  );
}
