import type { ReactNode } from "react";

import { PageContainer } from "./PageContainer";

type ContentProps = {
  children: ReactNode;
};

export function Content({ children }: ContentProps) {
  return (
    <PageContainer as="main">
      <section className="py-10 sm:py-14 lg:py-20">{children}</section>
    </PageContainer>
  );
}
