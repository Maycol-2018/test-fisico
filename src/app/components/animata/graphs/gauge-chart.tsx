"use client";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/utils";

interface GaugeChartProps {
  showValue?: boolean;
  size: number;
  gap: number;
  progress: number;
  trackClassName?: string;
  progressClassName?: string;
  circleWidth?: number;
  progressWidth?: number;
  responsiveSize?: boolean;
  rounded?: boolean;
  className?: string;
  children?: ReactNode;
}

const formatSizeResponsive = (windowWidth: number, size: number) => {
  if (windowWidth <= 768 && windowWidth > 467) return 120;
  if (windowWidth <= 467) return 100;

  return size;
};

export default function GaugeChart({
  showValue,
  size,
  progress,
  gap,
  progressClassName = "text-green-500",
  trackClassName = "text-black/10 dark:text-white/10",
  circleWidth = 16,
  progressWidth = 16,
  rounded = true,
  responsiveSize = false,
  className,
  children,
}: GaugeChartProps) {
  const [shouldUseValue, setShouldUseValue] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShouldUseValue(true);
    }, 250);

    // Set initial window width
    setWindowWidth(window.innerWidth);

    // Add event listener for window resize
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const sizeResponsive = responsiveSize
    ? formatSizeResponsive(windowWidth, size)
    : size;

  const radius = sizeResponsive / 2 - Math.max(progressWidth, circleWidth);
  const circumference = Math.PI * radius * 2;
  const adjustedProgress = shouldUseValue ? progress : 0;

  // Avoid values less than 0 and greater than 100
  const validatedProgress =
    adjustedProgress < 0 ? 0 : adjustedProgress > 100 ? 100 : adjustedProgress;

  // Calculate the stroke-dashoffset for the progress circle considering the gap
  const strokeDashoffsetProgress =
    circumference - (validatedProgress / 100) * (circumference - gap);

  return (
    <div className={className}>
      <div className="relative" style={{ width: sizeResponsive }}>
        <svg
          width={sizeResponsive}
          height={sizeResponsive}
          viewBox={`0 0 ${sizeResponsive} ${sizeResponsive}`}
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background Circle */}
          <circle
            r={radius}
            cx={sizeResponsive / 2}
            cy={sizeResponsive / 2}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={`${circleWidth}px`}
            strokeDasharray={circumference}
            strokeDashoffset={gap}
            strokeLinecap={rounded ? "round" : "butt"}
            className={cn("duration-500", trackClassName)}
            transform={`rotate(${90 + (gap / (2 * circumference)) * 360} ${
              sizeResponsive / 2
            } ${sizeResponsive / 2})`}
          />
          {/* Progress Circle */}
          <circle
            r={radius}
            cx={sizeResponsive / 2}
            cy={sizeResponsive / 2}
            stroke="currentColor"
            className={cn("duration-500", progressClassName)}
            strokeWidth={`${progressWidth}px`}
            strokeLinecap={rounded ? "round" : "butt"}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffsetProgress}
            transform={`rotate(${90 + (gap / (2 * circumference)) * 360} ${
              sizeResponsive / 2
            } ${sizeResponsive / 2})`}
          />
        </svg>
        {showValue && (
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono font-bold text-foreground"
            style={{ fontSize: sizeResponsive / 4 }}
          >
            {progress}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
