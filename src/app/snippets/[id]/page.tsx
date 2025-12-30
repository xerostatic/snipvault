import { db } from "@/db"
import { snippets } from "@/db/schema"
import { eq, sql } from "drizzle-orm"
import { notFound } from "next/navigation"
import { codeToHtml } from "shiki"
import { Badge } from "@/components/ui/badge"
import { formatDistanceToNow } from "date-fns"
import { CopyButton } from "@/components/copy-button"
import { Metadata } from "next"

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const snippet = await db.select().from(snippets).where(eq(snippets.id, parseInt(id))).limit(1)
  
  if (!snippet[0]) {
    return {
      title: "Snippet Not Found"
    }
  }

  return {
    title: `${snippet[0].title} | SnippetVault`,
    description: snippet[0].description || `Check out this ${snippet[0].language} snippet by ${snippet[0].author}`,
  }
}

export default async function SnippetPage({ params }: PageProps) {
  const { id } = await params
  const snippetId = parseInt(id)
  
  if (isNaN(snippetId)) notFound()

  // Fetch snippet
  const result = await db.select().from(snippets).where(eq(snippets.id, snippetId))
  const snippet = result[0]

  if (!snippet) notFound()

  // Increment views (non-blocking)
  await db.update(snippets)
    .set({ views: sql`${snippets.views} + 1` })
    .where(eq(snippets.id, snippetId))

  // Highlight code
  const lang = snippet.language || 'text'
  const highlightedCode = await codeToHtml(snippet.code, {
    lang,
    theme: 'vitesse-dark'
  })

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="capitalize text-base px-3 py-1">
            {snippet.language}
          </Badge>
          <span className="text-muted-foreground text-sm">
            {snippet.createdAt && formatDistanceToNow(snippet.createdAt, { addSuffix: true })}
          </span>
        </div>
        
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          {snippet.title}
        </h1>
        
        <div className="flex items-center gap-2 text-muted-foreground">
          <span>By <span className="font-semibold text-foreground">{snippet.author}</span></span>
          <span>•</span>
          <span>{snippet.views} views</span>
        </div>
      </div>

      {snippet.description && (
        <div className="prose prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-muted-foreground">
            {snippet.description}
          </p>
        </div>
      )}

      <div className="relative rounded-lg border bg-zinc-950 dark:bg-zinc-900">
        <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
          <span className="text-xs text-zinc-400 font-mono">{snippet.language}</span>
          <CopyButton value={snippet.code} />
        </div>
        <div 
          className="overflow-x-auto p-4 text-sm font-mono [&>pre]:!bg-transparent [&>pre]:!m-0"
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
        />
      </div>
    </div>
  )
}

