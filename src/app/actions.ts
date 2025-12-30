"use server"

import { db } from "@/db"
import { snippets } from "@/db/schema"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createSnippet(formData: FormData) {
  const title = formData.get("title") as string
  const code = formData.get("code") as string
  const language = formData.get("language") as string
  const description = formData.get("description") as string
  const author = (formData.get("author") as string) || "Anonymous"

  if (!title || !code || !language) {
    throw new Error("Missing required fields")
  }

  await db.insert(snippets).values({
    title,
    code,
    language,
    description,
    author,
  })

  revalidatePath("/")
  revalidatePath("/snippets")
  redirect("/snippets")
}

