import styles from './nav.module.css'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <ul className={styles.ul}>
        <Link href={"/"} ></Link>
        <li>Home</li>
        <Link href="/posts" >
        <li>Posts</li>
        </Link>
        <Link href="/users" >
        <li>Users</li>  
        </Link>
        <input type="text" placeholder='Search...' className={styles.search} />
        </ul>
    </nav>
  )
}