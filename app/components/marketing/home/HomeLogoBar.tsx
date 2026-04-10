"use client";

const logos = [
  "Google Calendar",
  "Spotify",
  "Philips Hue",
  "Home Assistant",
  "Tuya",
  "Google Meet",
  "WhatsApp",
  "Netflix",
] as const;

export function HomeLogoBar() {
  const doubled = [...logos, ...logos];

  return (
    <section className="relative border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-8">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] sm:text-sm">
          Works with
        </p>
        <span className="hidden text-[var(--color-primary)] sm:inline" aria-hidden>
          →
        </span>
        <div
          className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="flex w-max animate-home-marquee items-center gap-10 whitespace-nowrap pr-10">
            {doubled.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="text-sm font-semibold text-[var(--color-text-secondary)] sm:text-base"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
