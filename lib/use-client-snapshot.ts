import { useSyncExternalStore } from "react";

const subscribeNoop = () => () => {};

/**
 * 讀取「只在瀏覽器才知道」的值（使用者當地時間、網址參數…）。
 * 伺服器端與 hydration 時回傳 null，之後才換成瀏覽器的值，避免 hydration 不一致，
 * 也不需要在 effect 裡 setState。getSnapshot 必須回傳穩定（已快取）的值。
 */
export function useClientSnapshot<T>(getSnapshot: () => T): T | null {
  return useSyncExternalStore<T | null>(subscribeNoop, getSnapshot, () => null);
}

let nowCache: Date | null = null;
/** 第一次讀取時的當地時間（快取，讓 snapshot 保持穩定） */
export const getClientNow = () => (nowCache ??= new Date());
