import { Button as ButtonPrimitive } from "@base-ui/react/button";

import kakaoSpinner from "~/assets/kakao-spinner.svg";
import kakaoSymbol from "~/assets/kakao-symbol.svg";
import { cn } from "~/lib/utils";

interface KakaoButtonProps extends Omit<ButtonPrimitive.Props, "children"> {
  isLoading?: boolean;
}

// 카카오 공식 규격이라 눌려도 색을 바꾸지 않고 크기만 줄인다.
export function KakaoButton({
  isLoading = false,
  disabled,
  className,
  ...props
}: KakaoButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="kakao-button"
      className={cn(
        "relative inline-flex h-14 shrink-0 items-center justify-center rounded-kakao bg-kakao px-4 type-label-16 whitespace-nowrap text-kakao-foreground transition-transform outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none",
        className,
      )}
      {...props}
      // 로딩 중에는 다시 누를 수 없게 하되 초점은 잃지 않는다.
      disabled={disabled || isLoading}
      focusableWhenDisabled={isLoading}
      aria-busy={isLoading}
    >
      {/* 로딩 중에도 너비와 버튼 이름이 유지되도록 투명하게만 만든다. */}
      <span
        className={cn(
          "inline-flex items-center gap-2",
          isLoading && "opacity-0",
        )}
      >
        <img src={kakaoSymbol} alt="" className="size-5 shrink-0" />
        카카오로 시작하기
      </span>
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <img src={kakaoSpinner} alt="" className="size-6 animate-spin" />
        </span>
      )}
    </ButtonPrimitive>
  );
}
