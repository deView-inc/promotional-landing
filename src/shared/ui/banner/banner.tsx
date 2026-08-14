"use client";

import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import {Button} from "@/shared/ui/button/button";

interface Props {
  title: string;
  description: string;
  icon?: ReactNode;
  iconBackgroundColor?: string;
  isArrowHidden?: boolean;
  buttonLabel?:string
  onButtonClick?: () => void;
  color?: string;
  className?: string;
}

export const Banner = ({
                         title,
                         description,
                         icon,
                         iconBackgroundColor,
                         isArrowHidden = true,
                         buttonLabel,
                         onButtonClick,
                         color,
                         className,
                       }: Props) => {
  return (
    <div
      className={cn(
        "relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-border p-5",
        className
      )}
      style={color ? { backgroundImage: `linear-gradient(135deg, ${color}, transparent 70%)` } : undefined}
    >
      <div className="relative z-10 flex items-center gap-4">
        {icon && (
          <div className={cn("flex h-10 w-10 items-center justify-center rounded-full p-3", iconBackgroundColor)}>
            {icon}
          </div>
        )}
        <div>
          <h2  className="text-3xl text-chart-1">{title}</h2>
          <p className="text-sm text-chart-2">{description}</p>
        </div>
      </div>

      <div className="relative z-10 shrink-0">
          <Button
            type="button"
            onClick={onButtonClick}
            variant="primary"
            size="large"
          >
            {buttonLabel}
            {isArrowHidden &&
              <ArrowRight className="h-4 w-4 text-foreground-muted transition-transform group-hover:translate-x-0.5" />}

          </Button>
      </div>
    </div>
  );
};