"use server"
import {
  fetchClient,
  generatePostTag,
  updateClient
} from "@/common/clientAPI/fetchClient"
import { revalidatePath, revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

const Validation = z.object({
  title: z.string().min(3),
  body: z.string().min(3),
  tags: z.string()
})

export const likePost = async postId => {
  const post = await fetchClient(`/posts/${postId}`)
  updateClient("PATCH", `/posts/${postId}`, {
    reactions: {
      likes: post.reactions.likes + 1,
      dislikes: post.reactions.dislikes
    }
  })
  revalidateTag(generatePostTag(postId))
}

export const savePost = async (state, formData) => {
  const data = {}
  for (const pair of formData.entries()) {
    data[pair[0]] = pair[1]
  }

  const parseResult = Validation.safeParse(data)

  if (parseResult.success === false) {
    const newState = {
      errors: parseResult.error.flatten().fieldErrors
    }
    return newState
  }

  const id = Number(formData.get("id"))

  const dataToSend = {
    ...parseResult.data,
    tags: parseResult.data.tags ? data.tags.split(",") : [],
    reactions: id
      ? undefined
      : {
          likes: 0,
          dislikes: 0
        }
  }

  await updateClient(
    id ? "PATCH" : "POST",
    `/posts${id ? `/${id}` : ""}`,
    dataToSend
  )

  revalidatePath("/blog")
  if (id) {
    revalidateTag(generatePostTag(id))
  }
  redirect("/blog")
}
