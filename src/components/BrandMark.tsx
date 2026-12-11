export function BrandMark() {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        aria-hidden="true"
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 text-white shadow-xs ring-1 ring-zinc-950/10"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 3.25H5.25V12.75H3V3.25Z"
            fill="currentColor"
          />
          <path
            d="M7.5 3.25H13V5.25H9.65V7.1H12.35V9H9.65V10.75H13V12.75H7.5V3.25Z"
            fill="currentColor"
            fillOpacity="0.88"
          />
        </svg>
      </span>
      <span className="text-[15px] font-semibold tracking-[0.14em] text-zinc-950">
        ILBAEK
      </span>
    </span>
  );
}
