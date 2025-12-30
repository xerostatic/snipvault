import { db } from "@/db"
import { snippets } from "@/db/schema"
import { MetadataRoute } from "next"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const allSnippets = await db.select().from(snippets)

  const snippetEntries: MetadataRoute.Sitemap = allSnippets.map((snippet) => ({
    url: `https://snippet-vault.vercel.app/snippets/${snippet.id}`,
    lastModified: snippet.createdAt || new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  return [
    {
      url: "https://snippet-vault.vercel.app",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "https://snippet-vault.vercel.app/snippets",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...snippetEntries,
  ]
}

