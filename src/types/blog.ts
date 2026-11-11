export interface BlogPost {
  id: string
  slug: string
  title: string
  /** Short title (≤45 chars) for the <title> tag and search results; the page H1 keeps `title`. */
  seoTitle: string
  image: string
  description: string
  date: string
  content: string
}
