"use client"

import KoiPond from "@/components/ascii/pieces/koi-pond"

/**
 * A living ASCII layer behind the page: koi gliding under lily pads, showing
 * through the margins and the gaps between cards. Faded well back so it never
 * competes with the writing, and inert to the pointer.
 */
export default function Ambient() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-[0.42]">
      <KoiPond transparent className="h-full w-full" />
    </div>
  )
}
