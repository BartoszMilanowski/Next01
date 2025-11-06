import Link from "next/link"
import style from "./menu.module.scss"

export function Menu() {
  return (
    <ul className={style.menu}>
      <li className={style["menu-item"]}>
        <Link href="/">Strona główna</Link>
      </li>
      <li className={style["menu-item"]}>
        <Link href="/contact">Kontakt</Link>
      </li>
      <li className={style["menu-item"]}>
        <Link href="/contact/team">Zespół</Link>
      </li>
      <li className={style["menu-item"]}>
        <Link href="/contact/about-us">O nas</Link>
      </li>
      <li className={style["menu-item"]}>
        <Link href="/blog">Blog</Link>
      </li>
    </ul>
  )
}
