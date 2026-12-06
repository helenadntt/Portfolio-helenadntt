"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { destinationHref, type Destination } from "@/lib/modes";
import { useLang } from "./LangProvider";
import { useModeTransition } from "./TransitionProvider";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { to: Destination; hash?: string };

/** A real link (works with middle-click, crawlers, no-JS) that plays the mode transition on a normal click. */
export default function ModeLink({ to, hash, onClick, ...rest }: Props) {
  const { goTo } = useModeTransition();
  const { lang } = useLang();
  const href = destinationHref(to, lang) + (hash ? `#${hash}` : "");

  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    goTo(to, hash);
  }

  return <Link href={href} onClick={handle} {...rest} />;
}
