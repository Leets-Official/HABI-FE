import { Button as ButtonPrimitive } from "@base-ui/react/button";

import textSpinner from "~/assets/text-spinner.svg";
import { cn } from "~/lib/utils";

interface TextButtonProps extends ButtonPrimitive.Props {
  isLoading?: boolean;
}

// 주 버튼 아래에 두는 글자 버튼이다. 배경은 누르는 동안에만 보인다.
export function TextButton({
  isLoading = false,
  disabled,
  className,
  children,
  ...props
}: TextButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="text-button"
      className={cn(
        "relative inline-flex h-12 shrink-0 items-center justify-center rounded-lg type-label-14 whitespace-nowrap text-foreground outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 not-data-disabled:active:bg-surface disabled:pointer-events-none",
        className,
      )}
      {...props}
      // 로딩 중에는 다시 누를 수 없게 하되 초점은 잃지 않는다.
      disabled={disabled || isLoading}
      focusableWhenDisabled={isLoading}
      aria-busy={isLoading}
    >
      {/* 로딩 중에도 너비와 버튼 이름이 유지되도록 투명하게만 만든다. */}
      <span className={cn(isLoading && "opacity-0")}>{children}</span>
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <img src={textSpinner} alt="" className="size-6 animate-spin" />
        </span>
      )}
    </ButtonPrimitive>
  );
}
