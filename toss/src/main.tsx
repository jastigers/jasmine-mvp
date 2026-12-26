import { Environment, SafeArea } from "@apps-in-toss/web-framework";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

/** 토스 링크(intoss://n-jungsan?s=주소&p=이름)로 들어왔으면 받은 정산 화면부터 연다 */
function openSharedLink() {
  if (window.location.hash) return; // 새로고침이면 보던 화면 그대로
  const query = new URLSearchParams((Environment.initialURL ?? "").split("?")[1] ?? window.location.search);
  const slug = query.get("s");
  if (!slug) return;
  const person = query.get("p");
  const target = `#/s/${encodeURIComponent(slug)}${person ? `?p=${encodeURIComponent(person)}` : ""}`;
  window.history.replaceState(null, "", target);
}

/** 휴대폰 아래쪽 막대에 버튼이 가리지 않게 여백을 알려 준다 */
function keepSafeArea() {
  const apply = ({ bottom }: { bottom: number }) =>
    document.documentElement.style.setProperty("--safe-bottom", `${bottom}px`);
  apply(SafeArea.get());
  SafeArea.subscribe({ onEvent: apply });
}

openSharedLink();
keepSafeArea();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
