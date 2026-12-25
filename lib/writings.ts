/**
 * Writing, listed on the homepage.
 *
 * No backend: add an entry and it appears. `href` can be an external link
 * (Substack, Medium, a gist) or a path on this site. While the list is empty
 * the Writing tab shows a short placeholder instead.
 */

export type Writing = {
  title: string
  date: string
  readingTime?: string
  blurb?: string
  href: string
}

export const WRITINGS: Writing[] = [
  // {
  //   title: "Agents don't need better models, they need better affordances",
  //   date: "Dec 2026",
  //   readingTime: "8 min",
  //   blurb: "A year of watching agents fail, and almost none of it was reasoning.",
  //   href: "https://...",
  // },
]
