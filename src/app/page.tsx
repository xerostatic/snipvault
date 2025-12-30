import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code2, Zap, Globe } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center space-y-20 pt-20 text-center">
      <div className="space-y-6 max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent pb-2">
          Share Your Best Code <br /> With The World
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          SnippetVault is the coolest place to store, share, and discover code snippets. 
          Built for developers, by developers.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/snippets">
            <Button size="lg" className="gap-2">
              Browse Snippets <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/create">
            <Button size="lg" variant="outline">
              Share Code
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 max-w-5xl w-full">
        <div className="flex flex-col items-center space-y-2 p-6 rounded-2xl bg-card border shadow-sm">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <Code2 className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold">Syntax Highlighting</h3>
          <p className="text-muted-foreground">Beautiful code rendering for over 100+ languages.</p>
        </div>
        <div className="flex flex-col items-center space-y-2 p-6 rounded-2xl bg-card border shadow-sm">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <Zap className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold">Lightning Fast</h3>
          <p className="text-muted-foreground">Powered by Next.js and Neon for instant page loads.</p>
        </div>
        <div className="flex flex-col items-center space-y-2 p-6 rounded-2xl bg-card border shadow-sm">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <Globe className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold">Global Reach</h3>
          <p className="text-muted-foreground">SEO optimized to help your snippets get discovered.</p>
        </div>
      </div>
    </div>
  )
}
