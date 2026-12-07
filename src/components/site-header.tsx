"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark, Tagline } from "./brand-mark";
import { ChannelLinks } from "./channel-links";
import { IconClose, IconMenu, IconSearch, IconUser } from "./icons";
import { ThemeToggle } from "./theme-toggle";
import { WeatherChip } from "./weather-widget";
import { formatEditionDate } from "@/lib/format";
import { SECTIONS } from "@/lib/sections";
import { SITE } from "@/lib/seed-data";

export function SiteHeader({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-muted hidden items-center justify-between border-b border-[var(--rule-soft)] py-2 font-[family-name:var(--font-sans)] text-[11px] tracking-[0.14em] uppercase md:flex">
          <div className="flex flex-wrap gap-x-3">
            <span>{formatEditionDate()}</span>
            <span aria-hidden>|</span>
            <span>{SITE.edition}</span>
            <span aria-hidden>|</span>
            <span>{SITE.city}</span>
            <WeatherChip />
          </div>
          <div className="text-ink flex items-center gap-2">
            <div className="hidden lg:block">
              <ChannelLinks variant="icons" />
            </div>
            <Link
              href="/buscar"
              className="hover:text-blue inline-flex items-center gap-1 px-2 py-1"
            >
              <IconSearch />
              <span className="hidden lg:inline">Buscar</span>
            </Link>
            <Link
              href="/suscribirse"
              className="border-ink bg-ink text-paper hover:bg-blue hover:border-blue border px-3 py-1"
            >
              Suscríbete
            </Link>
            <Link
              href="/admin"
              className="hover:text-blue inline-flex items-center gap-1 px-2 py-1"
              aria-label="Redacción"
            >
              <IconUser />
              <span className="hidden lg:inline">Redacción</span>
            </Link>
            <ThemeToggle compact />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 py-3 md:hidden">
          <button
            type="button"
            className="border-ink border p-2"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
          <BrandMark size={48} />
          <div className="flex items-center gap-1">
            <Link href="/buscar" className="p-2" aria-label="Buscar">
              <IconSearch />
            </Link>
            <ThemeToggle compact />
          </div>
        </div>
        <p className="text-muted border-b border-[var(--rule-soft)] pb-2 text-center font-[family-name:var(--font-sans)] text-[10px] tracking-[0.16em] uppercase md:hidden">
          {formatEditionDate()} · {SITE.city}
        </p>

        <div className="hidden flex-col items-center py-5 md:flex">
          <BrandMark size={88} />
          <Tagline ruled />
        </div>

        <nav className="border-ink relative hidden border-y-[3px] md:block">
          <div className="flex items-center justify-center pr-10">
            <NavLinks current={current} />
            <Link
              href="/buscar"
              className="absolute right-0 p-2"
              aria-label="Buscar"
            >
              <IconSearch />
            </Link>
          </div>
        </nav>

        {open ? (
          <div className="border-ink bg-paper border-b py-4 md:hidden">
            <NavLinks
              current={current}
              stacked
              onNavigate={() => setOpen(false)}
            />
            <div className="mt-4 flex flex-col gap-2 font-[family-name:var(--font-sans)] text-[11px] tracking-[0.18em] uppercase">
              <Link href="/suscribirse" onClick={() => setOpen(false)}>
                Suscríbete
              </Link>
              <Link href="/admin" onClick={() => setOpen(false)}>
                Redacción
              </Link>
              <p className="text-muted pt-2">Canales</p>
              <ChannelLinks variant="menu" onNavigate={() => setOpen(false)} />
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}

function NavLinks({
  current,
  stacked = false,
  onNavigate,
}: {
  current?: string;
  stacked?: boolean;
  onNavigate?: () => void;
}) {
  const items = [
    { href: "/", slug: undefined as string | undefined, label: "Inicio" },
    ...SECTIONS.map((s) => ({
      href: `/seccion/${s.slug}`,
      slug: s.slug,
      label: s.label,
    })),
    { href: "/#app", slug: "app", label: "App" },
  ];

  return (
    <ul
      className={
        stacked
          ? "flex flex-col gap-3 font-[family-name:var(--font-sans)] text-[12px] tracking-[0.22em] uppercase"
          : "flex flex-wrap items-center justify-center font-[family-name:var(--font-sans)] text-[11px] tracking-[0.22em] uppercase"
      }
    >
      {items.map((item, i) => (
        <li
          key={item.href}
          className={
            stacked ? "" : `px-3 py-2 ${i > 0 ? "border-ink border-l" : ""}`
          }
        >
          <Link
            href={item.href}
            onClick={onNavigate}
            className={
              current === item.slug || (!current && item.href === "/")
                ? "font-semibold"
                : ""
            }
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
