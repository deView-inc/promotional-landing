export const CodeWindowHeader = () => {
  return (
    <div className="flex items-center gap-2 border-b border-border bg-popover px-3.5 py-3 ">
      <div className="flex items-center gap-1.5">
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF6A5A]" />
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#E7C15A]" />
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#64D890]" />
      </div>

      <span className="ml-2 font-mono text-[11.5px] text-[#626A73]">
        session · two_sum.js
      </span>

      <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-[#FF6A5A]">
        <span className="h-1.5 w-1.5 animate-live-pulse rounded-full bg-[#FF6A5A] animate-blink-caret" />
        LIVE 12:04
      </span>
    </div>
  );
};