import { Link } from 'react-router-dom'
import { posts } from './posts'
import './App.css'
import './posts/Post.css'

function App() {
  return (
    <article>
      <header>
        <h1>网页 UXD 笔记</h1>
        <nav>
          <Link to="/dynamics">动态</Link>
        </nav>
      </header>
      <p>
        通过动态、可互动文章列表、组件概念案例速查表来整合对于网页 UI/UX 的调研。
      </p>
      <p>
        当前尝试从历史溯源上分析项目价值：今天的网页界面不是凭空出现的。
        从纸张到电子文件，从单机程序到万维网，从静态页面到可交互应用，
        每一次技术跃迁都重新定义了人与信息的交互方式。
        这个项目试图沿着这条线索，拆解关键概念、组件与设计决策背后的演化逻辑，
        帮助理解当下的 UI/UX 为何是这样。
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
