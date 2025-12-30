import Link from "next/link"
import { Code2 } from "lucide-react"
import { ModeToggle } from "./mode-toggle"
import { Button } from "./ui/button"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Code2 className="h-6 w-6" />
          <span className="hidden font-bold sm:inline-block">
            SnippetVault
          </span>
        </Link>
        <div className="mr-4 hidden md:flex">
          <Link href="/snippets" className="mr-6 text-sm font-medium transition-colors hover:text-foreground/80 text-foreground/60">
            Browse
          </Link>
          <Link href="/about" className="mr-6 text-sm font-medium transition-colors hover:text-foreground/80 text-foreground/60">
            About
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Search component could go here */}
          </div>
          <nav className="flex items-center gap-2">
            <Link href="/create">
              <Button size="sm">Create Snippet</Button>
            </Link>
            <ModeToggle />
          </nav>
        </div>
      </div>
    </nav>
  )
}

