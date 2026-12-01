import { useEffect, useState } from "react";

const SHARE_URL = "https://kerri.co.kr/";
const SHARE_TEXT = "코치님, 레슨 기록과 일정 관리를 케리로 함께하면 좋을 것 같아요!";

/** 기기 공유 기능으로 코치앱 소개 페이지를 공유하고, 지원하지 않으면 링크를 복사한다. */
export function ShareCoachButton() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  async function onClick() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "케리 KERRI 코치앱", text: SHARE_TEXT, url: SHARE_URL });
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT}\n${SHARE_URL}`);
      setToast("링크를 복사했어요. 코치님께 붙여넣어 보내주세요.");
    } catch {
      setToast(`복사하지 못했어요. 이 주소를 보내주세요: ${SHARE_URL}`);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary px-6 text-[0.9rem] font-semibold text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
      >
        코치에게 케리 소개하기
      </button>
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-full bg-[var(--ink)] px-5 py-3 text-center text-[0.85rem] font-medium text-[var(--cream)] shadow-[var(--shadow-lift)] transition-opacity duration-300 ${
          toast ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {toast}
      </div>
    </>
  );
}
