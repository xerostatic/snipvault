"use client"

import * as React from "react"
import { useTransition } from "react"
import { createSnippet } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

export function CreateSnippetForm() {
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      try {
        await createSnippet(formData)
        toast.success("Snippet created!")
      } catch (error) {
        toast.error("Failed to create snippet")
      }
    })
  }

  return (
    <form action={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6 border rounded-xl bg-card">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Create Snippet</h1>
        <p className="text-muted-foreground">Share your code with the world.</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" placeholder="e.g. React Counter Hook" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="language">Language</Label>
        <div className="relative">
          <select 
            id="language" 
            name="language" 
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            defaultValue="typescript"
          >
            <option value="typescript">TypeScript</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="rust">Rust</option>
            <option value="go">Go</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="sql">SQL</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="code">Code</Label>
        <Textarea 
          id="code" 
          name="code" 
          placeholder="// Paste your code here..." 
          className="font-mono min-h-[200px]"
          required 
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea 
          id="description" 
          name="description" 
          placeholder="Explain what this snippet does..." 
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="author">Author (Optional)</Label>
        <Input id="author" name="author" placeholder="Your name or handle" />
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating...
          </>
        ) : (
          "Create Snippet"
        )}
      </Button>
    </form>
  )
}

