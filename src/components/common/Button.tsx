import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva } from 'class-variance-authority';

import { cn } from '~/lib/utils';

import { Spinner } from './Spinner';

export type ButtonVariant = 'default' | 'secondary' | 'neutral' | 'ghost' | 'outline' | 'destructive' | 'link';
export type ButtonSize = 'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg';

const FILLED_DISABLED_CLASS = 'disabled:bg-disabled disabled:text-disabled-foreground';
const PLAIN_DISABLED_CLASS = 'disabled:text-disabled-foreground';

// 보이는 크기는 작아도 after로 누르는 자리를 48 이상으로 넓힌다. 테두리가 있으면 1px이 줄어 그만큼 더한다.
const TOUCH_AREA_24_CLASS = 'after:absolute after:-inset-[13px]';
const TOUCH_AREA_32_CLASS = 'after:absolute after:-inset-[9px]';

// default, secondary, neutral, ghost는 피그마의 Primary, Secondary, Neutral, Text다. 나머지는 shadcn 컴포넌트가 쓴다.
// 로딩 중에는 눌린 색이 나오지 않도록 not-data-disabled를 붙인다.
const VARIANT_CLASS: Record<ButtonVariant, string> = {
  default: `bg-primary text-primary-foreground not-data-disabled:active:bg-primary-pressed ${FILLED_DISABLED_CLASS}`,
  secondary: `bg-secondary text-secondary-foreground not-data-disabled:active:bg-secondary-pressed not-data-disabled:active:text-secondary-pressed-foreground ${FILLED_DISABLED_CLASS}`,
  neutral: `bg-surface text-foreground not-data-disabled:active:bg-pressed ${FILLED_DISABLED_CLASS}`,
  ghost: `text-muted-foreground not-data-disabled:active:bg-surface aria-expanded:bg-surface ${PLAIN_DISABLED_CLASS}`,
  outline: `border border-border bg-background hover:bg-muted not-data-disabled:active:bg-accent aria-expanded:bg-muted ${PLAIN_DISABLED_CLASS}`,
  destructive: `bg-destructive-soft text-destructive not-data-disabled:active:translate-y-px focus-visible:ring-destructive/20 ${FILLED_DISABLED_CLASS}`,
  link: `text-primary underline-offset-4 not-data-disabled:active:translate-y-px hover:underline ${PLAIN_DISABLED_CLASS}`,
};

// xs, sm은 shadcn 컴포넌트가 쓰는 크기다.
const SIZE_CLASS: Record<ButtonSize, string> = {
  default: 'h-12 gap-2 px-4 type-label-14',
  xs: `h-6 gap-1 rounded-sm px-2 type-caption-12-medium [&_svg:not([class*='size-'])]:size-3 ${TOUCH_AREA_24_CLASS}`,
  sm: `h-8 gap-1 rounded-sm px-2 type-label-14 [&_svg:not([class*='size-'])]:size-4 ${TOUCH_AREA_32_CLASS}`,
  lg: 'h-14 gap-2 px-4 type-label-16',
  icon: 'size-12',
  'icon-xs': `size-6 rounded-sm [&_svg:not([class*='size-'])]:size-4 ${TOUCH_AREA_24_CLASS}`,
  'icon-sm': `size-8 rounded-sm [&_svg:not([class*='size-'])]:size-4 ${TOUCH_AREA_32_CLASS}`,
  'icon-lg': 'size-14',
};

export const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-lg whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
  {
    variants: { variant: VARIANT_CLASS, size: SIZE_CLASS },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

interface ButtonProps extends ButtonPrimitive.Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

// 피그마 Button에 맞춰 고친 파일이다. shadcn CLI로 덮어쓰지 않는다.
export function Button({
  variant = 'default',
  size = 'default',
  isLoading = false,
  disabled,
  focusableWhenDisabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
      // 로딩 중에는 다시 누를 수 없게 하되 초점은 잃지 않는다.
      disabled={disabled || isLoading}
      focusableWhenDisabled={isLoading || focusableWhenDisabled}
      aria-busy={isLoading || undefined}
    >
      {isLoading ? (
        <>
          {/* 너비와 버튼 이름이 유지되도록 내용은 투명하게만 만든다. */}
          <span className="inline-flex items-center gap-[inherit] opacity-0">{children}</span>
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner />
          </span>
        </>
      ) : (
        children
      )}
    </ButtonPrimitive>
  );
}
