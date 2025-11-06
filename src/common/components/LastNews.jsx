"use client"
import axios from "axios"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import style from "./lastNews.module.scss"
import { PUBLIC_API_URL, TOTAL_POST } from "../config"

const POST_LIMIT = 3

export const LastNews = () => {
  const [posts, setPosts] = useState(undefined)
  const [page, setPage] = useState(1)

  const fetchNews = useCallback(async () => {
    const res = await axios.get(`${PUBLIC_API_URL}/posts`, {
      params: { _limit: POST_LIMIT, _page: page }
    })
    setPosts(res.data)
  }, [page])

  useEffect(() => {
    fetchNews()
  }, [fetchNews, page])

  const onNextNews = useCallback(() => {
    setPage(prevPage => {
      if (prevPage + 1 < Math.ceil(TOTAL_POST / POST_LIMIT)) {
        return prevPage + 1
      }
    })
  }, [])

  return (
    posts && (
      <div className={style["last-news"]}>
        {posts.map(post => (
          <div key={post.id} className={style.item}>
            <h3>{post.title}</h3>
            <div className={style["item-link"]}>
              <Link href={`/blog/${post.id}`}>Czytaj więcej</Link>
            </div>
          </div>
        ))}
        <button className="btn" onClick={onNextNews}>
          Następny news
        </button>
      </div>
    )
  )
}

