import { cn } from "@/utils";
import { LucideProps } from "lucide-react";
import Image from "next/image";
import { ForwardRefExoticComponent, RefAttributes } from "react";

interface FlipCardProps extends React.HTMLAttributes<HTMLDivElement> {
  image?: string;
  emoji?: string;
  Icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  color?: string;
  title: string;
  description: string;
  subtitle?: string;
  rotate?: "x" | "y";

  fromColor?: string;

  viaColor?: string;

  toColor?: string;
}

export default function FlipCard({
  image,
  title,
  emoji,
  Icon,
  description,
  subtitle,
  color = "black",
  rotate = "y",
  className,
  fromColor = "#4158D0",
  viaColor = "#C850C0",
  toColor = "#FFCC70",
  ...props
}: FlipCardProps) {
  const rotationClass = {
    x: [
      "group-hover:[transform:rotateX(180deg)]",
      "[transform:rotateX(180deg)]",
    ],
    y: [
      "group-hover:[transform:rotateY(180deg)]",
      "[transform:rotateY(180deg)]",
    ],
  };
  const self = rotationClass[rotate];

  return (
    <div
      className={cn("group h-[300px] w-56 [perspective:1000px]", className)}
      {...props}
    >
      <div
        className={cn(
          "relative h-full transition-all duration-500 [transform-style:preserve-3d]",
          self[0]
        )}
      >
        {/* Front */}
        <section
          className="absolute h-full bg-gradient-to-r p-0.5 rounded-3xl w-full [backface-visibility:hidden]"
          style={{
            backgroundImage: `linear-gradient(to right, ${fromColor}, ${viaColor}, ${toColor})`,
          }}
        >
          {image ? (
            <Image
              src={image}
              alt="image"
              className="h-full w-full rounded-3xl object-cover shadow-2xl shadow-black/30"
              height={0}
              width={0}
              style={{
                height: "100%",
                width: "100%",
              }}
            />
          ) : emoji ? (
            <div
              className={cn(
                color && `bg-${color}`,
                "h-full w-full rounded-3xl shadow-2xl bg-white shadow-black/30"
              )}
            >
              <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  text-6xl font-bold">
                {emoji}
              </p>
            </div>
          ) : (
            <div
              className={cn(
                color && `bg-${color}`,
                "h-full w-full rounded-3xl shadow-2xl bg-white shadow-black/30"
              )}
            >
              <Icon className="absolute h-8 w-8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
          )}
          <div className="absolute bottom-4 left-4 text-xl font-bold text-blue-950">
            {title}
          </div>
        </section>

        {/* Back */}
        <section
          className={cn(
            "absolute h-full w-full rounded-3xl bg-black/90 p-4 text-slate-200 [backface-visibility:hidden]",
            self[1]
          )}
        >
          <div className="flex min-h-full flex-col gap-2">
            <h1 className="text-xl font-bold text-white">{subtitle}</h1>
            <p className="mt-1 border-t border-t-gray-200 py-4 text-sm font-medium leading-normal text-gray-100">
              {description}{" "}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
