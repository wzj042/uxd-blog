import { Link } from 'react-router-dom'
import './App.css'

function Dynamics() {
  return (
    <article>
      <header>
        <h1>动态</h1>
        <nav>
          <Link to="/">返回首页</Link>
        </nav>
      </header>
      <p>简要记录网页更新和其余相关动态。</p>
      <ul className="dynamics-list">
        <li>
          <time dateTime="2026-07-18T13:02:00+08:00">2026-07-18 13:02</time>
          {' '}修复首页 todo 锚点无法跳转的问题；润色首页介绍与《互联网、浏览器与网页的历史》部分段落。
        </li>
        <li>
          <time dateTime="2026-07-09T02:40:00+08:00">2026-07-09 02:40</time>
          {' '}和 AI 讨论项目思路，然后让其创建骨架，发第一条动态。
        </li>
      </ul>
    </article>
  )
}

export default Dynamics
