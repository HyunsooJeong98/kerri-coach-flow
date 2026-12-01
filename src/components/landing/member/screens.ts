import coachReportSummary from "@/assets/app-report-summary.png.asset.json";

/**
 * 회원앱 소개 페이지(/member)에 쓰이는 실제 앱 화면.
 * 값이 null이면 개발용 플레이스홀더가 표시된다. 실제 캡처를 받으면
 * lovable-assets로 업로드한 뒤 여기 url만 바꾸면 된다.
 */
export type ScreenKey =
  | "memberHome"
  | "memberReportTop"
  | "memberReportBottom"
  | "memberProgress"
  | "memberCalendar"
  | "memberTicket"
  | "memberNotify"
  | "memberMakeup"
  | "memberMessage"
  | "memberCoachProfile"
  | "coachReport";

export const SCREENS: Record<ScreenKey, { label: string; src: string | null }> = {
  memberHome: { label: "회원앱 홈 화면", src: null },
  memberReportTop: { label: "개인 맞춤 레슨 기록 (상단)", src: null },
  memberReportBottom: { label: "개인 맞춤 레슨 기록 (하단)", src: null },
  memberProgress: { label: "성장 기록 화면", src: null },
  memberCalendar: { label: "레슨 캘린더 화면", src: null },
  memberTicket: { label: "레슨권·남은 횟수 화면", src: null },
  memberNotify: { label: "알림 화면", src: null },
  memberMakeup: { label: "보강 요청 화면", src: null },
  memberMessage: { label: "1:1 메시지 화면", src: null },
  memberCoachProfile: { label: "코치 프로필 화면", src: null },
  coachReport: { label: "코치앱 AI 레슨 기록 화면", src: coachReportSummary.url },
};
