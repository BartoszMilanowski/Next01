import { commonMetadata } from "@/common/shared-metadata"
import { PostForm } from "./Form"
import { fetchClient } from "@/common/clientAPI/fetchClient"

export const metadata = {
  title: `Dodaj nowy post | ${commonMetadata.title}`
}

const NewPostPage = async ({ searchParams }) => {
  let post

  if (searchParams?.id) {
    post = await fetchClient(`/posts/${searchParams.id}`)
  }
  return (
    <>
      <h1>Nowy post</h1>
      <PostForm post={post} />
    </>
  )
}

export default NewPostPage
