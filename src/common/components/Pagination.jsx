import Link from "next/link"
import style from "./pagination.module.scss"

export const Pagination = ({ page, total, perPage }) => {
  const isNextPage = (page + 1) * perPage <= total

  return (
    <div className={style.pagination}>
      {page > 1 && (
        <Link href={`/blog?page=${page - 1}`}>Poprzednia strona</Link>
      )}
      <div>page: {page}</div>
      {isNextPage && (
        <Link href={`/blog?page=${page + 1}`}>Następna strona</Link>
      )}
    </div>
  )
}
