import { Environment, SafeArea } from "@apps-in-toss/web-framework";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

/**
 * 밖에서 들어온 주소에 맞는 화면부터 연다.
 * - 받은 정산: intoss://n-jungsan?s=주소&p=이름
 * - 주요 기능 "지난 정산 확인하기": intoss://n-jungsan/?go=history
 */
function openFromLink() {
  if (window.location.hash) return; // 새로고침이면 보던 화면 그대로
  const link = new URLSearchParams((Environment.initialURL ?? "").split("?")[1]);
  const page = new URLSearchParams(window.location.search);
  const get = (key: string) => link.get(key) ?? page.get(key);

  const slug = get("s");
  if (slug) {
    const person = get("p");
    const target = `#/s/${encodeURIComponent(slug)}${person ? `?p=${encodeURIComponent(person)}` : ""}`;
    window.history.replaceState(null, "", target);
  } else if (get("go") === "history") {
    // 뒤로 가기를 누르면 앱이 닫히지 않고 첫 화면으로 가게, 첫 화면을 아래에 깔아 둔다
    window.history.replaceState(null, "", "#/");
    window.history.pushState(null, "", "#/history");
  }
}

/** 휴대폰 아래쪽 막대에 버튼이 가리지 않게 여백을 알려 준다 */
function keepSafeArea() {
  const apply = ({ bottom }: { bottom: number }) =>
    document.documentElement.style.setProperty("--safe-bottom", `${bottom}px`);
  apply(SafeArea.get());
  SafeArea.subscribe({ onEvent: apply });
}

openFromLink();
keepSafeArea();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
