import type { ElementType, ReactNode } from "react";

import clsx from "clsx";

type PageContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "main";
};

export function PageContainer<T extends ElementType = "div">({ children, className, as }: PageContainerProps) {
  const Component = as ?? "div";

  return (
    <Component
      className={clsx(
        "mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </Component>
  );
}
