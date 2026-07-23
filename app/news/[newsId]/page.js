import { use } from 'react'

const NewsArticlePage = ({ params }) => {
  const { newsId } = use(params)

  return <div>{newsId}</div>
}

export default NewsArticlePage