import { db } from "@/db"
import { snippets } from "@/db/schema"
import { desc } from "drizzle-orm"
import { SnippetCard } from "@/components/snippet-card"
import { codeToHtml } from "shiki"

export const dynamic = 'force-dynamic'

export default async function SnippetsPage() {
  const allSnippets = await db.select().from(snippets).orderBy(desc(snippets.createdAt))
  
  const snippetsWithHighlight = await Promise.all(allSnippets.map(async (snippet) => {
    // Basic language mapping fallback
    const lang = snippet.language || 'text'
    try {
      const highlightedCode = await codeToHtml(snippet.code, {
        lang,
        theme: 'vitesse-dark'
      })
      return { ...snippet, highlightedCode }
    } catch (e) {
      // Fallback if language not found
      const highlightedCode = await codeToHtml(snippet.code, {
        lang: 'text',
        theme: 'vitesse-dark'
      })
      return { ...snippet, highlightedCode }
    }
  }))

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Latest Snippets</h1>
        <p className="text-muted-foreground">Discover the latest code shared by the community.</p>
      </div>
      
      {snippetsWithHighlight.length === 0 ? (
        <div className="text-center py-20 border rounded-lg bg-muted/20">
          <p className="text-muted-foreground">No snippets yet. Be the first to create one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {snippetsWithHighlight.map((snippet) => (
            <SnippetCard 
              key={snippet.id} 
              snippet={snippet} 
              highlightedCode={snippet.highlightedCode} 
            />
          ))}
        </div>
      )}
    </div>
  )
}

