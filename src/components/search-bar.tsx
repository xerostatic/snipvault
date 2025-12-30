"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useDebounce } from "@/hooks/use-debounce"

export function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = React.useState(searchParams.get("q") || "")
  const [language, setLanguage] = React.useState(searchParams.get("lang") || "all")
  const debouncedSearch = useDebounce(search, 300)

  React.useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    
    if (debouncedSearch) {
      params.set("q", debouncedSearch)
    } else {
      params.delete("q")
    }
    
    // Always reset to page 1 on new search
    params.delete("page")
    
    router.push(`/snippets?${params.toString()}`)
  }, [debouncedSearch, router]) // Removed searchParams to avoid loop, we construct from current url state in effect if needed but simpler to just push

  const handleLanguageChange = (value: string) => {
    setLanguage(value)
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== "all") {
      params.set("lang", value)
    } else {
      params.delete("lang")
    }
    params.delete("page")
    router.push(`/snippets?${params.toString()}`)
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search snippets..."
          className="pl-8"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <Select value={language} onValueChange={handleLanguageChange}>
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Language" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Languages</SelectItem>
          <SelectItem value="typescript">TypeScript</SelectItem>
          <SelectItem value="javascript">JavaScript</SelectItem>
          <SelectItem value="python">Python</SelectItem>
          <SelectItem value="rust">Rust</SelectItem>
          <SelectItem value="go">Go</SelectItem>
          <SelectItem value="sql">SQL</SelectItem>
          <SelectItem value="css">CSS</SelectItem>
          <SelectItem value="html">HTML</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

