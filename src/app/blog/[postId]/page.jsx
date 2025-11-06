import style from "./Post.module.scss"
import { fetchClient, generatePostTag } from "@/common/clientAPI/fetchClient"
import { LikePost } from "../LikePost"

export const fetchPost = async postId => {
  return await fetchClient(`/posts/${postId}`, {
    tags: [generatePostTag(postId)]
  })
}

export const generateMetadata = async ({ params }) => {
  const post = await fetchPost(+params.postId)

  return {
    title: post.title
  }
}

const PostPage = async ({ params }) => {

  const post = await fetchPost(+params.postId)

  return (
    <div>
      <div className={style.headline}>
        <h1>{post.title}</h1>
        <a href={`/blog/new?id=${post.id}`} className="btn">
          Edytuj post
        </a>
      </div>
      <p>{post.body}</p>
      {post.tags && post.tags.length > 0 && (
        <div className={style.tags}>
          {post.tags.map(tag => (
            <em key={tag}>{tag}</em>
          ))}
        </div>
      )}

      <div className={style.likes}>Likes: {post.reactions.likes}</div>

      <LikePost postId={post.id} />
    </div>
  )
}

export default PostPage
