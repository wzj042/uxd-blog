import { Link } from 'react-router-dom'
import { posts } from './posts/index.js'
import './App.css'
import './posts/Post.css'

function Posts() {
  return (
    <article>
      <header>
        <h1>文章</h1>
        <nav>
          <Link to="/">返回首页</Link>
        </nav>
      </header>
      <p>按时间顺序排列的笔记与文章。</p>
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/posts/${post.slug}`}>{post.title}</Link>
            <time dateTime={post.date}>{post.date}</time>
            <p>{post.summary}</p>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default Posts
