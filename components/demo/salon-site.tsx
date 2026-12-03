"use client";

import { useMemo, useState } from "react";
import { ArrowLeftIcon, CalendarDaysIcon, CheckIcon, ScissorsIcon, SparklesIcon, UserRoundIcon } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { getClientNow, useClientSnapshot } from "@/lib/use-client-snapshot";
import { cn } from "@/lib/utils";

// 「小日子髮廊」：虛構店家，示範「線上預約」方案。所有資料只存在瀏覽器，不會送出。

const SERVICES = [
  { id: "cut", name: "剪髮", minutes: 60, price: 600, note: "含洗髮與造型" },
  { id: "color", name: "染髮", minutes: 120, price: 2200, note: "短髮價，長髮另計" },
  { id: "perm", name: "燙髮", minutes: 150, price: 2800, note: "含基礎護理" },
  { id: "care", name: "結構式護髮", minutes: 60, price: 1200, note: "受損髮質推薦" },
] as const;

const STYLISTS = [
  { id: "amy", name: "Amy", title: "店長・剪裁" },
  { id: "ken", name: "Ken", title: "設計師・染燙" },
  { id: "any", name: "不指定", title: "由店家安排" },
] as const;

const SLOTS = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];
const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

type ServiceId = (typeof SERVICES)[number]["id"];
type StylistId = (typeof STYLISTS)[number]["id"];

/** 依日期與設計師產生固定的「已被預約」時段，讓示範看起來真實 */
function isBooked(date: Date, stylist: StylistId, slot: string) {
  const seed = date.getDate() * 31 + date.getMonth() * 7 + stylist.length * 13 + Number(slot.slice(0, 2));
  return seed % 4 === 0;
}

const STEPS = ["服務", "設計師", "時段", "資料"];

export function SalonSite({ dict }: { dict: Dictionary["demo"] }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<ServiceId | null>(null);
  const [stylist, setStylist] = useState<StylistId | null>(null);
  const [dayIndex, setDayIndex] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);
  // 日期在瀏覽器端產生（使用者當地時間）
  const now = useClientSnapshot(getClientNow);

  const days = useMemo(() => {
    if (!now) return [];
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      d.setHours(0, 0, 0, 0);
      return d;
    });
  }, [now]);

  const selectedService = SERVICES.find((s) => s.id === service);
  const selectedStylist = STYLISTS.find((s) => s.id === stylist);
  const selectedDay = days[dayIndex];
  const phoneValid = /^09\d{8}$/.test(phone.replace(/[\s-]/g, ""));

  const slotDisabled = (d: Date, s: string) => {
    if (d.getDay() === 1) return true; // 週一公休
    if (now && d.toDateString() === now.toDateString() && Number(s.slice(0, 2)) <= now.getHours()) return true;
    return isBooked(d, stylist ?? "any", s);
  };

  const fmtDay = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}（${WEEKDAYS[d.getDay()]}）`;

  const reset = () => {
    setStep(0);
    setService(null);
    setStylist(null);
    setSlot(null);
    setName("");
    setPhone("");
    setDone(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f1ed] text-[#2e2a28]">
      <header className="border-b border-[#2e2a28]/10 bg-[#f5f1ed]">
        <div className="mx-auto flex max-w-xl items-center justify-between px-5 py-3">
          <span className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#c98b8b] text-white">
              <ScissorsIcon className="size-4" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[17px] font-bold">小日子髮廊</span>
              <span className="text-[10px] tracking-[0.25em] text-[#c98b8b] uppercase">Little Days Hair</span>
            </span>
          </span>
          <span className="text-[13px] text-[#2e2a28]/60">線上預約</span>
        </div>
      </header>

      <main className="mx-auto flex max-w-xl flex-col gap-5 px-5 py-6">
        {!done ? (
          <>
            {/* 步驟列 */}
            <ol className="flex items-center gap-1.5" aria-label="預約步驟">
              {STEPS.map((label, i) => (
                <li key={label} className="flex flex-1 flex-col gap-1.5">
                  <span className={cn("h-1 rounded-full transition-colors duration-300", i <= step ? "bg-[#c98b8b]" : "bg-[#2e2a28]/10")} />
                  <span className={cn("text-[12px]", i === step ? "font-semibold text-[#2e2a28]" : "text-[#2e2a28]/45")}>
                    {i + 1}. {label}
                  </span>
                </li>
              ))}
            </ol>

            <section key={step} className="flex animate-in flex-col gap-4 duration-300 fade-in slide-in-from-right-4">
              {step === 0 && (
                <>
                  <h1 className="text-[22px] font-bold">想做什麼服務？</h1>
                  <div className="flex flex-col gap-2.5">
                    {SERVICES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setService(s.id);
                          setStep(1);
                        }}
                        className={cn(
                          "flex items-center justify-between gap-4 rounded-2xl border bg-white p-4 text-left transition-all active:scale-[0.99]",
                          service === s.id ? "border-[#c98b8b] ring-2 ring-[#c98b8b]/30" : "border-[#2e2a28]/10 hover:border-[#c98b8b]/60",
                        )}
                      >
                        <span className="flex flex-col gap-0.5">
                          <span className="text-[17px] font-semibold">{s.name}</span>
                          <span className="text-[13px] text-[#2e2a28]/55">
                            約 {s.minutes} 分鐘・{s.note}
                          </span>
                        </span>
                        <span className="shrink-0 text-[17px] font-semibold text-[#b06f6f] tabular-nums">${s.price.toLocaleString()}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <h1 className="text-[22px] font-bold">指定設計師</h1>
                  <div className="grid grid-cols-3 gap-2.5">
                    {STYLISTS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setStylist(s.id);
                          setSlot(null);
                          setStep(2);
                        }}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-2xl border bg-white px-2 py-4 transition-all active:scale-[0.98]",
                          stylist === s.id ? "border-[#c98b8b] ring-2 ring-[#c98b8b]/30" : "border-[#2e2a28]/10 hover:border-[#c98b8b]/60",
                        )}
                      >
                        <span className="flex size-14 items-center justify-center rounded-full bg-[#ecdcd6] text-[#b06f6f]">
                          {s.id === "any" ? <SparklesIcon className="size-6" /> : <UserRoundIcon className="size-6" />}
                        </span>
                        <span className="text-[15px] font-semibold">{s.name}</span>
                        <span className="text-[11px] text-[#2e2a28]/55">{s.title}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h1 className="text-[22px] font-bold">選擇日期與時段</h1>
                  <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
                    {days.map((d, i) => {
                      const closed = d.getDay() === 1;
                      return (
                        <button
                          key={d.toISOString()}
                          type="button"
                          disabled={closed}
                          onClick={() => {
                            setDayIndex(i);
                            setSlot(null);
                          }}
                          className={cn(
                            "flex w-16 shrink-0 flex-col items-center gap-0.5 rounded-xl border py-2.5 transition-colors",
                            closed && "opacity-40",
                            dayIndex === i ? "border-[#2e2a28] bg-[#2e2a28] text-white" : "border-[#2e2a28]/10 bg-white",
                          )}
                        >
                          <span className="text-[11px] opacity-70">{i === 0 ? "今天" : `週${WEEKDAYS[d.getDay()]}`}</span>
                          <span className="text-[18px] font-bold tabular-nums">{d.getDate()}</span>
                          <span className="text-[10px] opacity-60">{closed ? "公休" : `${d.getMonth() + 1}月`}</span>
                        </button>
                      );
                    })}
                  </div>
                  {selectedDay ? (
                    <div className="grid grid-cols-4 gap-2">
                      {SLOTS.map((s) => {
                        const disabled = slotDisabled(selectedDay, s);
                        return (
                          <button
                            key={s}
                            type="button"
                            disabled={disabled}
                            onClick={() => setSlot(s)}
                            className={cn(
                              "rounded-xl border py-2.5 text-[15px] font-medium tabular-nums transition-colors",
                              disabled && "border-transparent bg-[#2e2a28]/5 text-[#2e2a28]/30 line-through",
                              !disabled && slot === s && "border-[#c98b8b] bg-[#c98b8b] text-white",
                              !disabled && slot !== s && "border-[#2e2a28]/10 bg-white hover:border-[#c98b8b]/60",
                            )}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                  <button
                    type="button"
                    disabled={!slot}
                    onClick={() => setStep(3)}
                    className="mt-2 rounded-full bg-[#2e2a28] py-3.5 text-[16px] font-semibold text-white transition-opacity disabled:opacity-30"
                  >
                    下一步
                  </button>
                </>
              )}

              {step === 3 && (
                <>
                  <h1 className="text-[22px] font-bold">留下聯絡資料</h1>
                  <div className="rounded-2xl border border-[#2e2a28]/10 bg-white p-4 text-[14px] leading-relaxed">
                    <p className="font-semibold">
                      {selectedService?.name}・{selectedStylist?.name}
                    </p>
                    <p className="text-[#2e2a28]/65">
                      {selectedDay ? fmtDay(selectedDay) : ""} {slot}・約 {selectedService?.minutes} 分鐘・${selectedService?.price.toLocaleString()}
                    </p>
                  </div>
                  <label className="flex flex-col gap-1.5 text-[14px] font-medium">
                    姓名
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="王小美"
                      autoComplete="off"
                      className="rounded-xl border border-[#2e2a28]/15 bg-white px-4 py-3 text-[16px] font-normal outline-none focus:border-[#c98b8b] focus:ring-2 focus:ring-[#c98b8b]/25"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-[14px] font-medium">
                    手機
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0912345678"
                      inputMode="tel"
                      autoComplete="off"
                      className="rounded-xl border border-[#2e2a28]/15 bg-white px-4 py-3 text-[16px] font-normal tabular-nums outline-none focus:border-[#c98b8b] focus:ring-2 focus:ring-[#c98b8b]/25"
                    />
                    {phone && !phoneValid ? <span className="text-[12px] font-normal text-[#c0504d]">請輸入 09 開頭的 10 碼手機號碼</span> : null}
                  </label>
                  <p className="text-[12px] text-[#2e2a28]/50">{dict.noSubmit}</p>
                  <button
                    type="button"
                    disabled={!name.trim() || !phoneValid}
                    onClick={() => setDone(true)}
                    className="rounded-full bg-[#c98b8b] py-3.5 text-[16px] font-semibold text-white transition-opacity disabled:opacity-35"
                  >
                    確認預約
                  </button>
                </>
              )}
            </section>

            {step > 0 ? (
              <button type="button" onClick={() => setStep((s) => s - 1)} className="flex items-center gap-1 self-start text-[14px] text-[#2e2a28]/60">
                <ArrowLeftIcon className="size-4" />
                上一步
              </button>
            ) : null}
          </>
        ) : (
          <section className="flex animate-in flex-col gap-6 duration-500 fade-in zoom-in-95">
            <div className="flex flex-col items-center gap-3 pt-4 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-[#2f8f5b] text-white">
                <CheckIcon className="size-8" />
              </span>
              <h1 className="text-[24px] font-bold">預約完成！</h1>
              <p className="text-[15px] text-[#2e2a28]/65">
                {selectedDay ? fmtDay(selectedDay) : ""} {slot}，期待見到你 ✂️
              </p>
            </div>

            {/* 店家收到的通知（示意） */}
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#2e2a28]/60">
                <CalendarDaysIcon className="size-4" />
                同一時間，店家的 LINE 會收到：
              </span>
              <div className="overflow-hidden rounded-2xl border border-[#2e2a28]/10 bg-[#8fa6c1]/25 shadow-sm">
                <div className="flex items-center gap-2 bg-[#2f8f5b] px-4 py-2 text-[13px] font-semibold text-white">
                  <span className="flex size-6 items-center justify-center rounded-full bg-white/20 text-[11px]">預</span>
                  小日子髮廊 預約小幫手
                </div>
                <div className="flex flex-col gap-2 p-4">
                  <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[14px] leading-relaxed shadow-sm">
                    <p className="font-semibold">🔔 新預約</p>
                    <p>
                      {name}・{phone}
                    </p>
                    <p>
                      {selectedDay ? fmtDay(selectedDay) : ""} {slot}
                    </p>
                    <p>
                      {selectedService?.name}（約 {selectedService?.minutes} 分鐘）
                    </p>
                    <p>設計師：{selectedStylist?.name}</p>
                  </div>
                  <span className="text-[11px] text-[#2e2a28]/45">剛剛</span>
                </div>
              </div>
            </div>

            <p className="text-center text-[12px] text-[#2e2a28]/50">{dict.noSubmit}</p>
            <button type="button" onClick={reset} className="rounded-full border border-[#2e2a28]/20 py-3 text-[15px] font-medium">
              再試一次
            </button>
          </section>
        )}
      </main>

      <footer className="px-5 py-8 text-center text-[12px] text-[#2e2a28]/45">© 小日子髮廊（虛構店家）· 網站由 Hy.C Studio 示範製作</footer>
    </div>
  );
}
