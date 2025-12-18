/** @format */

import Link from "next/link";

export default function Logo({ size = "default" }) {
  const dimensions = size === "small" ? { width: 24, height: 24 } : { width: 32, height: 32 };

  return (
    <Link href="/" className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
      <div className="flex items-center justify-center">
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 2C12.268 2 6 8.268 6 16c0 11.046 14 22 14 22s14-10.954 14-22c0-7.732-6.268-14-14-14z"
            className="fill-primary"
          />
          <circle cx="20" cy="16" r="4" fill="white" />
          <path
            d="M35 35l-5-5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className="text-xl font-bold text-text-main">Road Incident</span>
    </Link>
  );
}
