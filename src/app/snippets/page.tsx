import { db } from "@/db"
import { snippets } from "@/db/schema"
import { desc, and, ilike, or, eq, sql } from "drizzle-orm"
import { SnippetCard } from "@/components/snippet-card"
import { SearchBar } from "@/components/search-bar"
import { codeToHtml } from "shiki"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

export const dynamic = 'force-dynamic'

const PAGE_SIZE = 12;

interface SearchParams {
  q?: string;
  lang?: string;
  page?: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

export default async function SnippetsPage(props: PageProps) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  const query = searchParams.q || "";
  const language = searchParams.lang;

  // Build filters
  const conditions = [];
  
  if (query) {
    conditions.push(or(
      ilike(snippets.title, `%${query}%`),
      ilike(snippets.description, `%${query}%`),
      ilike(snippets.code, `%${query}%`)
    ));
  }

  if (language && language !== 'all') {
    conditions.push(eq(snippets.language, language));
  }

  // Get total count for pagination
  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  
  const [countResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(snippets)
    .where(whereClause);
  
  const totalCount = Number(countResult.count);
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  // Get snippets
  const allSnippets = await db
    .select()
    .from(snippets)
    .where(whereClause)
    .orderBy(desc(snippets.createdAt))
    .limit(PAGE_SIZE)
    .offset((page - 1) * PAGE_SIZE);
  
  const snippetsWithHighlight = await Promise.all(allSnippets.map(async (snippet) => {
    const lang = snippet.language || 'text';
    try {
      const highlightedCode = await codeToHtml(snippet.code, {
        lang,
        theme: 'vitesse-dark'
      });
      return { ...snippet, highlightedCode };
    } catch (e) {
      const highlightedCode = await codeToHtml(snippet.code, {
        lang: 'text',
        theme: 'vitesse-dark'
      });
      return { ...snippet, highlightedCode };
    }
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Browse Snippets</h1>
          <p className="text-muted-foreground">
            Search through {totalCount} snippets of code shared by the community.
          </p>
        </div>
        <SearchBar />
      </div>
      
      {snippetsWithHighlight.length === 0 ? (
        <div className="text-center py-20 border rounded-lg bg-muted/20">
          <p className="text-muted-foreground">No snippets found matching your criteria.</p>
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <Link href={`/snippets?q=${query}&lang=${language || 'all'}&page=${page - 1}`} className={page <= 1 ? "pointer-events-none" : ""}>
            <Button variant="outline" size="icon" disabled={page <= 1}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center px-4 text-sm font-medium">
            Page {page} of {totalPages}
          </div>
          <Link href={`/snippets?q=${query}&lang=${language || 'all'}&page=${page + 1}`} className={page >= totalPages ? "pointer-events-none" : ""}>
            <Button variant="outline" size="icon" disabled={page >= totalPages}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
