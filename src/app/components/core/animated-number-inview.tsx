"use client";
import { AnimatedNumber } from "@/components/core/animated-number";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

export function AnimatedNumberInView({
  to,
  duration,
}: {
  to: number;
  duration: number;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref);
  
  if (isInView && value === 0) 
    setValue(to);


  return (
    <div className="flex w-full items-center justify-center" ref={ref}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        className="mr-3 h-10 w-10 fill-transparent stroke-zinc-800 stroke-[1.3]"
      >
        <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"></path>
      </svg>
      <AnimatedNumber
        className="inline-flex items-center font-mono text-8xl font-light text-zinc-800"
        springOptions={{
          bounce: 0,
          duration: duration * 1000,
        }}
        value={value}
      />
    </div>
  );
}
