import { useId } from "react";

export function Logo({ size = 32 }: { size?: number }) {
  const gid = `vb-g-${useId().replace(/:/g, "")}`;
  return (
    <span className="inline-flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0057ff" />
            <stop offset="1" stopColor="#0046cc" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill={`url(#${gid})`} />
        <path d="M10 12 L17.5 29 L22 19" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 11 L30 11 L26 17 L31 17 L22 30" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.92" />
      </svg>
      <span className="text-[17px] font-extrabold tracking-tight">
        VocaBoost<span className="text-brand"> AI</span>
      </span>
    </span>
  );
}
