import Link from 'next/link'

import styles from './main-header.module.css'

const MainHeader = () => (
  <nav>
    <Link href="/">Home</Link>
    <Link href="/news">News</Link>
  </nav>
)

export default MainHeader