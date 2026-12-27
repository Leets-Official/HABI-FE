const WIDTH = 1080;
const HEIGHT = 1920;

/**
 * 화면 요소를 1080×1920 PNG로 만든다. 요소의 비율은 9:16이어야 한다.
 *
 * 카카오톡 인앱에서 동작하지 않으면 이 파일의 구현만 바꾼다.
 */
export async function captureImage(node: HTMLElement): Promise<Blob> {
  const { toBlob } = await import("html-to-image");
  const blob = await toBlob(node, {
    canvasWidth: WIDTH,
    canvasHeight: HEIGHT,
    pixelRatio: 1,
    waitForFonts: true,
  });

  if (!blob) {
    throw new Error("이미지를 만들지 못했습니다.");
  }
  return blob;
}
