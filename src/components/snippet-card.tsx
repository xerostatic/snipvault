import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDistanceToNow } from "date-fns"
import { Eye } from "lucide-react"

interface SnippetCardProps {
  snippet: {
    id: number
    title: string
    language: string
    author: string | null
    views: number | null
    createdAt: Date | null
  }
  highlightedCode: string
}

export function SnippetCard({ snippet, highlightedCode }: SnippetCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:border-primary/50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <Link href={`/snippets/${snippet.id}`} className="hover:underline">
            <CardTitle className="text-xl">{snippet.title}</CardTitle>
          </Link>
          <Badge variant="secondary" className="capitalize">
            {snippet.language}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          by {snippet.author} • {snippet.createdAt && formatDistanceToNow(snippet.createdAt, { addSuffix: true })}
        </p>
      </CardHeader>
      <CardContent className="flex-1 pb-3 relative">
        <div 
          className="max-h-[200px] overflow-hidden rounded-md bg-muted/50 text-xs [&>pre]:!bg-transparent [&>pre]:!p-4 [&>pre]:!m-0"
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
        />
        <div className="absolute bottom-3 left-6 right-6 h-20 bg-gradient-to-t from-card via-card/50 to-transparent pointer-events-none" />
      </CardContent>
      <CardFooter className="flex justify-between pt-0 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Eye className="h-4 w-4" />
          <span>{snippet.views} views</span>
        </div>
        <Link href={`/snippets/${snippet.id}`} className="text-primary hover:underline">
          View Snippet
        </Link>
      </CardFooter>
    </Card>
  )
}

