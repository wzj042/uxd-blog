import { Link } from "react-router-dom";
import "./App.css";
import "./posts/Post.css";

function App() {
  return (
    <article>
      <header>
        <h1>网页 UXD 笔记</h1>
        <nav>
          <Link to="/posts">文章</Link>{' '}
          <Link to="/dynamics">动态</Link>
        </nav>
      </header>
      <p>
        <b>感觉当前思路有点跑偏，或许可以先从 UXD 是什么、解决什么、为什么出现、有哪些组成部分、邻近领域有那些、为何发展成今天这样子开始？（但作为个人学习笔记我也不太确定相关内容回复是否正确）</b>
        <blockquote>
          <i>尝试从历史溯源上理解项目价值</i><br/><br/>
          从纸张到电子文件，从单机程序到万维网，从静态页面到可交互应用……<br/><br/>
          每一次技术跃迁都重新定义了人与信息的交互方式。<br/><br/>
          这里试着沿技术发展史——从 ARPANET 到现代浏览器——拆解关键概念、组件与设计决策背后的演化逻辑，
          借此梳理和学习 UXD（用户体验设计）。
        </blockquote>
      </p>

      <section>
        <h2>待办</h2>
        <ul>
          <li>
            <Link to="/posts/web-history#todo">继续修订《互联网、浏览器与网页的历史》</Link>
          </li>
        </ul>
      </section>

    </article>
  );
}

export default App;
