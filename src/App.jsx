import { Link } from 'react-router-dom'
import './App.css'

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
    </article>
  )
}

export default App
