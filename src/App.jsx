import { Link } from 'react-router-dom'
import { posts } from './posts'
import './App.css'
import './posts/Post.css'

function App() {
  return (
    <article>
      <header>
        <h1>UXD 笔记</h1>
        <nav>
          <Link to="/dynamics">动态</Link>
        </nav>
      </header>
      <p>
        通过动态、可互动文章列表、组件概念案例速查表来整合对于网页 UI/UX 的调研。
      </p>

      <section>
        <h2>文章</h2>
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link to={`/posts/${post.slug}`}>{post.title}</Link>
              <time dateTime={post.date}>{post.date}</time>
              <p>{post.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default App
