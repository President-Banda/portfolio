import getPostMetaData from '../../components/getPostMetaData'
import BlogClient from '../../components/BlogClient'

export const metadata = {
  title: 'Blog | Albert Banda',
  description: 'Cloud, infrastructure, and lessons from the terminal.',
}

const Blog = () => {
  const posts = getPostMetaData()
  return <BlogClient posts={posts} />
}

export default Blog
