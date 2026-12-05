"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

function CustomHandle({ position }: { position: number }) {
  return (
    <div
      className="absolute inset-y-0 z-10 flex w-0.5 -translate-x-1/2 items-center justify-center bg-ink/40"
      style={{ left: `${position}%` }}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-ink"
        >
          <path d="M8 7l-5 5 5 5" />
          <path d="M16 7l5 5-5 5" />
        </svg>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full">
      <ReactCompareSlider
        suppressHydrationWarning
        itemOne={
          <ReactCompareSliderImage
            src="/before.jpg"
            alt="До детейлинга"
            style={{ objectFit: "cover" }}
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src="/after.jpg"
            alt="После детейлинга"
            style={{ objectFit: "cover" }}
          />
        }
        defaultPosition={50}
        handle={<CustomHandle position={50} />}
        className="h-full w-full"
      />
    </section>
  );
}
