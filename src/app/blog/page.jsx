import style from "./Blog.module.scss"
import { commonMetadata } from "@/common/shared-metadata"
import { Pagination } from "@/common/components/Pagination"
import Link from "next/link"
import { fetchClient } from "@/common/clientAPI/fetchClient"
import { TOTAL_POST } from "../../common/config"

export const metadata = {
  title: `Blog | ${commonMetadata.title}`
}

const POST_PER_PAGE = 10

export default async function BlogPage({ searchParams }) {
  let page = 1
  if (searchParams?.page) {
    page = Number(searchParams?.page) || 1
  }

  const queryParams = new URLSearchParams({
    _limit: POST_PER_PAGE.toString(),
    _page: page.toString(),
    _order: "desc",
    _sort: "id"
  })

  const posts = await fetchClient(`/posts?${queryParams}`, { revalidate: 5 })

  return (
    <div>
      <div className={style.headline}>
        <h1>Blog</h1>
        <a href="/blog/new" className="btn">
          Dodaj post
        </a>
      </div>
      {posts.map(post => (
        <div className={style.item} key={post.id}>
          <h3>{post.title}</h3>
          <Link href={`/blog/${post.id}`}>Czytaj więcej</Link>
        </div>
      ))}

      <Pagination page={page} total={TOTAL_POST} perPage={POST_PER_PAGE} />
    </div>
  )
}
