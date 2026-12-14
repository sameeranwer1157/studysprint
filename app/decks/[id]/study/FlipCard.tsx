// An index card that turns over to show the answer.
// Both faces share one grid cell, so the card is as tall as its longer side.
export function FlipCard({ front, back, revealed }: { front: string; back: string; revealed: boolean }) {
  const face =
    "[grid-area:1/1] flex min-h-72 flex-col rounded-2xl border border-line bg-card shadow-[0_1px_0_var(--color-line),0_12px_32px_-18px_rgb(35_33_29/0.35)] [backface-visibility:hidden]";

  return (
    <div className="[perspective:1400px]">
      <div
        className={`grid transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-reduce:transition-none ${
          revealed ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div className={face} aria-hidden={revealed}>
          <p className="px-6 pt-5 pb-3 text-sm text-muted">Question</p>
          <div className="h-0.5 bg-accent" />
          <p className="flex flex-1 items-center justify-center px-6 py-8 text-center text-2xl leading-snug font-bold break-words sm:text-3xl">
            {front}
          </p>
        </div>

        <div className={`${face} ruled [transform:rotateY(180deg)]`} aria-hidden={!revealed}>
          <p className="truncate px-6 pt-5 pb-3 text-sm text-muted">{front}</p>
          <div className="h-0.5 bg-accent" />
          <p className="flex flex-1 items-center justify-center px-6 py-8 text-center text-2xl leading-snug break-words sm:text-3xl">
            {back}
          </p>
        </div>
      </div>
    </div>
  );
}
