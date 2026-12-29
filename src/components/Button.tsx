import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";

import { cn } from "~/lib/utils";

export type ButtonVariant =
  "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";
export type ButtonSize =
  "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";

const FILLED_DISABLED_CLASS =
  "disabled:bg-disabled disabled:text-muted-foreground";
const PLAIN_DISABLED_CLASS = "disabled:text-disabled-foreground";

// 보이는 크기는 작아도 after로 누르는 자리를 테두리 1px까지 더해 48로 넓힌다.
const TOUCH_AREA_24_CLASS = "after:absolute after:-inset-[13px]";
const TOUCH_AREA_32_CLASS = "after:absolute after:-inset-[9px]";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  default: `bg-primary text-primary-foreground active:bg-primary-pressed ${FILLED_DISABLED_CLASS}`,
  outline: `border-border bg-background hover:bg-muted active:bg-accent aria-expanded:bg-muted ${PLAIN_DISABLED_CLASS}`,
  secondary: `bg-secondary text-secondary-foreground ${FILLED_DISABLED_CLASS}`,
  ghost: `hover:bg-muted active:bg-accent aria-expanded:bg-muted ${PLAIN_DISABLED_CLASS}`,
  destructive: `bg-destructive-soft text-destructive focus-visible:border-destructive/40 focus-visible:ring-destructive/20 ${FILLED_DISABLED_CLASS}`,
  link: `text-primary underline-offset-4 hover:underline ${PLAIN_DISABLED_CLASS}`,
};

// xs, sm은 shadcn 컴포넌트가 쓰는 크기다.
const SIZE_CLASS: Record<ButtonSize, string> = {
  default: "h-12 gap-2 px-6 type-label-14",
  xs: `h-6 gap-1 rounded-sm px-2 type-caption-12-medium [&_svg:not([class*='size-'])]:size-3 ${TOUCH_AREA_24_CLASS}`,
  sm: `h-8 gap-1 rounded-sm px-2 type-label-14 [&_svg:not([class*='size-'])]:size-4 ${TOUCH_AREA_32_CLASS}`,
  lg: "h-14 gap-2 px-6 type-label-16",
  icon: "size-12",
  "icon-xs": `size-6 rounded-sm [&_svg:not([class*='size-'])]:size-4 ${TOUCH_AREA_24_CLASS}`,
  "icon-sm": `size-8 rounded-sm [&_svg:not([class*='size-'])]:size-4 ${TOUCH_AREA_32_CLASS}`,
  "icon-lg": "size-14",
};

export const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
  {
    variants: { variant: VARIANT_CLASS, size: SIZE_CLASS },
    defaultVariants: { variant: "default", size: "default" },
  },
);

interface ButtonProps extends ButtonPrimitive.Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

// 피그마 Foundation의 Button & Touch Area에 맞춰 고친 파일이다. shadcn CLI로 덮어쓰지 않는다.
export function Button({
  variant = "default",
  size = "default",
  className,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
