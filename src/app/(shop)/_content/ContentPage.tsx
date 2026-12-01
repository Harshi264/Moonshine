import type { ReactNode } from "react";
import { Container, PageHeading } from "@/components/shop/Container";

interface ContentPageProps {
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: string;
  children: ReactNode;
}

export function ContentPage({ eyebrow, title, description, meta, children }: ContentPageProps) {
  return (
    <Container className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl space-y-8 sm:space-y-10">
        <header className="space-y-3">
          <PageHeading eyebrow={eyebrow} title={title} description={description} />
          {meta ? <p className="text-body-sm text-foreground-subtle">{meta}</p> : null}
        </header>
        {children}
      </div>
    </Container>
  );
}
