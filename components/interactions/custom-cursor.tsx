"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Hy.C 專屬游標
 * - 點：Hy.C 字標裡的「方形句點」，精準跟隨滑鼠
 * - 框：C6 圖標的圓角方塊外形，帶慣性跟隨
 *   · 移到按鈕 / 連結上 → 框吸附並包住該元素
 *   · 移到 [data-cursor="view"]（案例卡片）→ 放大成實心方塊並顯示「查看」
 *   · 移到輸入框 → 隱藏，交還系統文字游標
 *   · 按下 → 縮小回饋
 * 另外負責：[data-magnetic] 磁吸、[data-spotlight] 聚光燈座標。
 * 只在精準指標（滑鼠 / 觸控板）裝置啟用；觸控裝置維持原樣。
 */

type Mode = "default" | "link" | "view" | "text" | "hidden";

const INTERACTIVE = 'a, button, [role="button"], [role="option"], [role="combobox"], [role="tab"], summary, label[for]';
const TEXT_INPUT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"]';
const RING = 34; // 預設框邊長
const VIEW = 84; // 「查看」狀態邊長

export function CustomCursor({ viewLabel }: { viewLabel: string }) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const pathname = usePathname();
  // 示範店家網站是「別人的品牌」，維持系統游標
  const disabled = pathname.includes("/demo/");

  useEffect(() => {
    if (disabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const mouse = { x: -100, y: -100 };
    // 目前框的位置與尺寸（中心點座標）
    const cur = { x: -100, y: -100, w: RING, h: RING, r: 10 };
    const target = { x: -100, y: -100, w: RING, h: RING, r: 10 };
    let mode: Mode = "hidden";
    let pressed = false;
    let snapEl: Element | null = null;
    let magneticEl: HTMLElement | null = null;
    let spotlightEl: HTMLElement | null = null;
    let frame = 0;

    const setMode = (next: Mode) => {
      if (next === mode) return;
      mode = next;
      ring.dataset.mode = next;
      dot.dataset.mode = next;
    };

    const releaseMagnet = () => {
      if (magneticEl) {
        magneticEl.style.transform = "";
        magneticEl = null;
      }
    };

    const resolve = (el: Element | null) => {
      snapEl = null;
      if (!el) return setMode("hidden");

      const viewEl = el.closest<HTMLElement>('[data-cursor="view"]');
      if (viewEl) {
        label.textContent = viewEl.dataset.cursorLabel || viewLabel;
        return setMode("view");
      }
      if (el.closest(TEXT_INPUT)) return setMode("text");

      const interactive = el.closest(INTERACTIVE);
      if (interactive) {
        const rect = interactive.getBoundingClientRect();
        // 小型元素才吸附包覆；大區塊只放大框
        if (rect.height <= 64 && rect.width <= 360) snapEl = interactive;
        return setMode("link");
      }
      setMode("default");
    };

    const updateTarget = () => {
      if (snapEl && mode === "link") {
        const rect = snapEl.getBoundingClientRect();
        const pad = 6;
        target.x = rect.left + rect.width / 2;
        target.y = rect.top + rect.height / 2;
        target.w = rect.width + pad * 2;
        target.h = rect.height + pad * 2;
        const br = parseFloat(getComputedStyle(snapEl).borderRadius) || 6;
        target.r = Math.min(br + pad, target.h / 2);
      } else {
        const size = mode === "view" ? VIEW : mode === "link" ? RING * 1.5 : RING;
        target.x = mouse.x;
        target.y = mouse.y;
        target.w = size;
        target.h = size;
        target.r = size * 0.225; // C6 圓角比例 18/80
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (mode === "hidden") {
        // 第一次進入：直接定位，避免從角落飛入
        cur.x = mouse.x;
        cur.y = mouse.y;
      }
      // 指標移進 iframe 後父頁收不到事件，先把游標藏起來
      if ((e.target as Element).tagName === "IFRAME") {
        setMode("hidden");
        return;
      }
      resolve(e.target as Element);

      // 磁吸
      const mag = (e.target as Element).closest<HTMLElement>("[data-magnetic]");
      if (mag !== magneticEl) releaseMagnet();
      if (mag && !reduceMotion) {
        magneticEl = mag;
        const rect = mag.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        mag.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
      }

      // 聚光燈
      const spot = (e.target as Element).closest<HTMLElement>("[data-spotlight]");
      if (spot !== spotlightEl) {
        spotlightEl?.removeAttribute("data-spot-active");
        spotlightEl = spot;
        spot?.setAttribute("data-spot-active", "");
      }
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        spot.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
    };

    const onDown = () => {
      pressed = true;
      ring.dataset.pressed = "true";
    };
    const onUp = () => {
      pressed = false;
      ring.dataset.pressed = "false";
    };
    const onLeave = () => {
      setMode("hidden");
      releaseMagnet();
      spotlightEl?.removeAttribute("data-spot-active");
      spotlightEl = null;
    };
    // 捲動時游標下的元素會改變
    const onScroll = () => resolve(document.elementFromPoint(mouse.x, mouse.y));

    const loop = () => {
      frame = requestAnimationFrame(loop);
      updateTarget();
      const k = reduceMotion ? 1 : 0.2;
      const ks = reduceMotion ? 1 : 0.18;
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;
      cur.w += (target.w - cur.w) * ks;
      cur.h += (target.h - cur.h) * ks;
      cur.r += (target.r - cur.r) * ks;
      const scale = pressed ? 0.86 : 1;

      ring.style.width = `${cur.w}px`;
      ring.style.height = `${cur.h}px`;
      ring.style.borderRadius = `${cur.r}px`;
      ring.style.transform = `translate3d(${cur.x - cur.w / 2}px, ${cur.y - cur.h / 2}px, 0) scale(${scale})`;
      dot.style.transform = `translate3d(${mouse.x - 3.5}px, ${mouse.y - 3.5}px, 0)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    // 點進 iframe 時焦點離開父頁
    window.addEventListener("blur", onLeave);
    loop();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      releaseMagnet();
      root.classList.remove("has-custom-cursor");
    };
  }, [viewLabel, disabled]);

  return (
    <div aria-hidden className="hyc-cursor">
      <div ref={ringRef} className="hyc-cursor-ring" data-mode="hidden">
        <span ref={labelRef} className="hyc-cursor-label" />
      </div>
      <div ref={dotRef} className="hyc-cursor-dot" data-mode="hidden" />
    </div>
  );
}
