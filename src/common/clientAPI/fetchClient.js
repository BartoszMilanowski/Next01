import { notFound } from "next/navigation"
import { API_URL } from "../config"

export async function fetchClient(url, options = { revalidate: 10 }) {
  const { revalidate, tags } = options
  const res = await fetch(`${API_URL}${url}`, { next: { revalidate, tags } })

  if (!res.ok && res.status === 404) {
    throw notFound()
  }
  if (!res.ok) {
    throw new Error("problem with getting post")
  }

  const post = await res.json()

  return post
}

export async function updateClient(method, url, data) {
  const res = await fetch(`${API_URL}${url}`, {
    method,
    body: JSON.stringify(data),
    headers: { Accept: "application/json", "Content-type": "application/json" }
  })

  if (!res.ok) {
    console.log(res)
    throw new Error(`problem with update data, status code: ${res.status}`)
  }
}

export function generatePostTag(postId) {
  return `post${postId}`
}
