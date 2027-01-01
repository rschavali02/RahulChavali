"use client"

import type { MouseEvent, ReactNode } from "react"

/** Scrolls to a section on this page without adding its #id to the URL. */
export default function ScrollLink({ to, children }: { to: string; children: ReactNode }) {
  const onClick = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const target = document.getElementById(to)
    if (!target) return
    e.preventDefault()
    target.scrollIntoView()
    // Keyboard and screen reader users continue from the section, as with a normal anchor.
    target.focus({ preventScroll: true })
  }
  return (
    <a href={`#${to}`} onClick={onClick}>
      {children}
    </a>
  )
}
