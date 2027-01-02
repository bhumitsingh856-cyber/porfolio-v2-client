"use client";

import NextLink from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useRef, useLayoutEffect, type ComponentProps, type ReactNode } from "react";

// Resolve the snapshot only after Next has committed the destination route.
let pending: { path: string; done: () => void } | undefined;

export function ProjectLink(props: ComponentProps<typeof NextLink>) {
  const router = useRouter();
  return (
    <NextLink
      {...props}
      onNavigate={(event) => {
        const path = props.href;
        if (
          typeof path !== "string" ||
          !path.startsWith("/work/") ||
          !document.startViewTransition ||
          matchMedia("(prefers-reduced-motion: reduce)").matches ||
          path === location.pathname ||
          pending
        )
          return;
        event.preventDefault();
        const root = document.documentElement;
        const slug = path.split("/").pop();
        const source = Array.from(
          document.querySelectorAll<HTMLElement>("[data-study]"),
        ).find((el) => el.dataset.study === slug);
        source?.classList.add("shared-source");
        root.classList.add("changing-page");
        const transition = document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              // Slow connections and navigation errors must never freeze the screen.
              const timer = window.setTimeout(done, 900);
              function done() {
                clearTimeout(timer);
                if (pending?.done === done) pending = undefined;
                resolve();
              }
              pending = { path, done };
              router.push(path);
            }),
        );
        transition.finished.finally(() => {
          source?.classList.remove("shared-source");
          root.classList.remove("changing-page");
        });
      }}
    />
  );
}

export default function PageTransition({ children }: { children: ReactNode }) {
  const shell = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useLayoutEffect(() => {
    if (pending?.path === path) {
      shell.current?.classList.add("shared-arrival");
      pending.done();
    }
  }, [path]);
  return (
    <div ref={shell} key={path} className="page-shell">
      {children}
    </div>
  );
}
