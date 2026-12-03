import { BREAK_END, BREAK_START, FREE_OVER, bangkokMinutes, breakState, formatSpan } from "./breakTime";
import { useNow } from "./useNow";

const DAY = 24 * 60;
const pct = (m: number) => `${(m / DAY) * 100}%`;

/** The live thing: a day drawn as a band, the lunch break as the one aqua window, and now as a marker. */
export function BreakClock({ compact = false }: { compact?: boolean }) {
  const now = useNow();
  const s = breakState(now);
  const m = bangkokMinutes(now);
  const line = s.on
    ? `Break time is on. Orders ship free for ${formatSpan(s.minutesLeft)} more.`
    : `Next break in ${formatSpan(s.minutesUntil)}. Orders placed 12:00–13:00 ship free.`;

  if (compact) {
    return (
      <p className={`break-compact ${s.on ? "is-on" : ""}`} aria-live="polite">
        {line}
      </p>
    );
  }
  return (
    <div className={`break-clock ${s.on ? "is-on" : ""}`}>
      <p className="break-clock__line" aria-live="polite">{line}</p>
      <div
        className="break-clock__day"
        role="img"
        aria-label={`Bangkok time ${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.floor(m % 60)).padStart(2, "0")}. The free-shipping break runs 12:00 to 13:00.`}
      >
        <span className="break-clock__window" style={{ left: pct(BREAK_START), width: pct(BREAK_END - BREAK_START) }} />
        <span className="break-clock__now" style={{ left: pct(m) }} />
      </div>
      <ol className="break-clock__hours" aria-hidden="true">
        {/* clock hours, not index numbers — taste-skill-ignore */}
        {["00", "06", "12", "18", "24"].map((h) => ( // taste-skill-ignore
          <li key={h}>{h}:00</li>
        ))}
      </ol>
      <p className="break-clock__note">Bangkok time. Orders over ฿{FREE_OVER.toLocaleString("en-US")} ship free all day.</p>
    </div>
  );
}
