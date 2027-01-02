"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import { Moon, Sun, Search, Menu, X, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

import deepModels from "@/lib/dl.json";
import models from "@/lib/ml.json";
const links = [
  ["/", "Index"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/certificates", "Certificates"],
  ["/contact", "Contact"],
];
const commands = [
  ...links,
  ["/about#skills", "Skills"],
  ["/resume", "Résumé"],
  ["/work#machine-learning", "Machine learning"],
  ["/work#deep-learning", "Deep learning"],
  ...[...projects, ...models, ...deepModels].map((p) => [
    "/work/" + p.slug,
    p.name,
  ]),
];

function theme(event: React.MouseEvent) {
  const html = document.documentElement;
  html.style.setProperty("--cx", event.clientX + "px");
  html.style.setProperty("--cy", event.clientY + "px");
  function toggle() {
    const dark = html.classList.toggle("dark");
    window.dispatchEvent(new Event("palettechange"));
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }
  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion:reduce)").matches
  )
    return toggle();
  html.classList.add("switching");
  document
    .startViewTransition(toggle)
    .finished.finally(() => html.classList.remove("switching"));
}

function MobileNavigation({ search }: { search: () => void }) {
  const panel = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  function close() {
    panel.current?.close();
  }
  useEffect(() => {
    const desktop = matchMedia("(min-width:768px)");
    const dismiss = () => {
      if (desktop.matches) close();
    };
    desktop.addEventListener("change", dismiss);
    return () => desktop.removeEventListener("change", dismiss);
  }, []);
  useEffect(() => {
    close();
  }, [path]);
  return (
    <div className="md:hidden">
      <button
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="site-menu"
        className="round"
        onClick={() => panel.current?.showModal()}
      >
        <Menu />
      </button>
      <dialog
        data-lenis-prevent
        ref={panel}
        id="site-menu"
        aria-label="Site navigation"
      >
        <div className="menu-body">
          <div className="bar">
            <span className="eyebrow">Bhumit Singh / Index</span>
            <button className="round" aria-label="Close menu" onClick={close}>
              <X />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {links.map(([href, label], i) => {
              const active =
                path === href || (href !== "/" && path.startsWith(href));
              return (
                <Link
                  href={href}
                  key={href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  style={{ animationDelay: 65 + i * 45 + "ms" }}
                >
                  <small>0{i + 1}</small>
                  {label}
                  {active ? <span className="current-dot" /> : <ArrowUpRight />}
                </Link>
              );
            })}
          </nav>
          <div className="bar flex-wrap">
            <button
              className="pill gap-2"
              onClick={() => {
                close();
                search();
              }}
            >
              <Search size={16} /> Search
            </button>
            <a
              href="/Bhumit-Singh.pdf"
              download
              className="pill"
              onClick={close}
            >
              Résumé ↓
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
export function SiteHeader() {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, set] = useState("");
  const results = commands.filter(([, name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  function open() {
    set("");
    dialog.current?.showModal();
    dialog.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else if (!document.querySelector("dialog[open]")) open();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-background/95 backdrop-blur-md print:hidden">
        <div className="mast">
          <Link
            className="text-display pr-2 text-3xl font-bold tracking-[-.16em]"
            href="/"
            aria-label="Home"
          >
            BS
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {links.slice(0, 4).map(([href, label]) => (
              <Link className="relative roll" href={href} key={label}>
                {(path === href || (href !== "/" && path.startsWith(href))) && (
                  <motion.i
                    className="absolute -left-3 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-current"
                    layoutId="active"
                  />
                )}
                <span>
                  <b data-text={label}>{label}</b>
                </span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <button
                className="round"
                onClick={open}
                title="Search · Ctrl K"
                aria-label="Search"
              >
                <Search />
              </button>
            </div>
            <MobileNavigation search={open} />
            <button className="round" aria-label="Switch theme" onClick={theme}>
              <Sun className="hidden dark:block" />
              <Moon className="dark:hidden" />
            </button>
            <Link className="pill" href="/contact">
              Contact ↗
            </Link>
          </div>
        </div>
      </header>
      <dialog
        className="palette"
        ref={dialog}
        data-lenis-prevent
        aria-label="Search portfolio"
      >
        <div className="bar">
          <input
            aria-label="Find a page"
            placeholder="Find a page or project…"
            value={query}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results.length)
                dialog.current?.querySelector("a")?.click();
            }}
          />
          <button
            className="round"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        {results.map(([href, name]) => (
          <Link
            className="line block"
            key={href}
            href={href}
            onClick={() => dialog.current?.close()}
          >
            {name} ↗
          </Link>
        ))}
        {!results.length && <p>No results</p>}
      </dialog>
    </>
  );
}
