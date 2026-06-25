import { AlertTriangle, CheckCircleIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils";
import type { FC } from "react";

const bannerVariants = cva(
  "border text-center p-4 text-sm flex items-center w-full rounded-xl",
  {
    variants: {
      variant: {
        warning: "bg-yellow-200/80 border-yellow-300 text-primary",
        success: "bg-emerald-500 border-emerald-500 text-white",
      },
    },
    defaultVariants: {
      variant: "warning",
    },
  }
);

const iconMap = {
    warning: AlertTriangle,
    success: CheckCircleIcon,
    
}
interface BannerProps extends VariantProps<typeof bannerVariants> {
    label: string;
}

export const Banner: FC<BannerProps> = ({
    label,
    variant
}) => {
    const Icon = iconMap[variant || "warning"]; // Use the imported iconMap object
    return (
        <div className={cn(bannerVariants({ variant }))}>
          <Icon className="h-4 w-4 mr-2" />
          {label}
        </div>
      );
      
};
