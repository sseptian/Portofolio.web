import React from "react";
import { cn } from "../../utils/cn";

export function OrbitingCircles({
  className,
  children,
  reverse = false,
  duration = 20,
  radius = 160,
  path = true,
  iconSize = 30,
  speed = 1,
  ...props
}) {
  const calculatedDuration = duration / speed;
  const count = React.Children.count(children);

  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <circle
            className="stroke-blue-900/15 stroke-1 dark:stroke-blue-300/15"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}
      {React.Children.map(children, (child, index) => {
        const angle = count > 0 ? (360 / count) * index : 0;
        return (
          <div
            style={{
              "--duration": calculatedDuration,
              "--radius": radius,
              "--angle": angle,
              width: `${iconSize}px`,
              height: `${iconSize}px`,
              animationDirection: reverse ? "reverse" : "normal",
            }}
            className={cn(
              "animate-orbit absolute flex transform-gpu items-center justify-center rounded-full",
              className
            )}
            {...props}
          >
            {child}
          </div>
        );
      })}
    </>
  );
}

export default OrbitingCircles;
