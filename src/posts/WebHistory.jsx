import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Post.css'

const timeline = [
  {
    year: '1969',
    title: 'ARPANET',
    detail: '美国国防部高级研究计划局建立的 ARPANET 实现了首个节点间的远程通信，被视为互联网的前身。',
  },
  {
    year: '1983',
    title: 'TCP/IP 协议',
    detail: 'ARPANET 全面采用 TCP/IP 协议族，网络之间得以互联互通，现代互联网的技术基础由此奠定。',
  },
  {
    year: '1989',
    title: '万维网（WWW）',
    detail: '蒂姆·伯纳斯-李在 CERN 提出万维网构想，旨在让全球的科学家通过超文本链接共享信息。',
  },
  {
    year: '1990',
    title: '第一个网页浏览器',
    detail: '伯纳斯-李开发了 WorldWideWeb（后改名为 Nexus），它既是浏览器也是编辑器，运行于 NeXT 计算机。',
  },
  {
    year: '1993',
    title: 'Mosaic 浏览器',
    detail: '伊利诺伊大学的 Mosaic 首次支持图片内嵌显示，让网页从纯文本走向图文并茂，推动了 Web 的大众化。',
  },
  {
    year: '1994–1998',
    title: '浏览器大战',
    detail: 'Netscape Navigator 与 Internet Explorer 激烈竞争，催生了 JavaScript、CSS 等关键技术，也带来了一段兼容性的黑暗时期。',
  },
  {
    year: '2004',
    title: 'Firefox',
    detail: 'Mozilla Firefox 1.0 发布，以开源、安全、标准兼容重新点燃浏览器创新，打破了 IE 的垄断。',
  },
  {
    year: '2008',
    title: 'Google Chrome',
    detail: 'Chrome 以 V8 引擎、简洁界面和快速迭代改变了浏览器格局，并推动 Web 标准与 Web 应用的飞速发展。',
  },
]

const quizzes = [
  {
    question: '第一个网页浏览器最初叫什么名字？',
    options: ['Mosaic', 'WorldWideWeb', 'Netscape Navigator', 'Nexus'],
    answer: 'WorldWideWeb',
  },
  {
    question: '哪一年 TCP/IP 成为 ARPANET 的标准协议？',
    options: ['1969', '1983', '1989', '1993'],
    answer: '1983',
  },
]

function WebHistory() {
  const [open, setOpen] = useState(new Set())
  const [selected, setSelected] = useState({})

  function toggle(year) {
    const next = new Set(open)
    if (next.has(year)) {
      next.delete(year)
    } else {
      next.add(year)
    }
    setOpen(next)
  }

  function choose(qIndex, option) {
    setSelected((prev) => ({ ...prev, [qIndex]: option }))
  }

  return (
    <article className="post">
      <header>
        <h1>互联网、浏览器与网页的历史</h1>
        <nav>
          <Link to="/">返回首页</Link>
        </nav>
      </header>

      <p>
        互联网、浏览器与网页并不是一夜之间出现的。从军方实验网络到家家户户的窗口，
        理解这段历史能帮助我们看清今天 UI/UX 设计所依赖的技术边界与可能性。
      </p>

      <section>
        <h2>时间轴</h2>
        <p>点击年份可展开详情。</p>
        <ul className="timeline">
          {timeline.map((item) => (
            <li key={item.year}>
              <button
                type="button"
                onClick={() => toggle(item.year)}
                aria-expanded={open.has(item.year)}
              >
                <time>{item.year}</time>
                <span>{item.title}</span>
              </button>
              {open.has(item.year) && <p>{item.detail}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>小测验</h2>
        {quizzes.map((q, i) => {
          const picked = selected[i]
          const correct = picked === q.answer
          return (
            <fieldset key={i} className="quiz">
              <legend>{q.question}</legend>
              {q.options.map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name={`quiz-${i}`}
                    value={option}
                    checked={picked === option}
                    onChange={() => choose(i, option)}
                  />
                  {option}
                </label>
              ))}
              {picked && (
                <p className={correct ? 'correct' : 'wrong'}>
                  {correct ? '回答正确。' : `不对，正确答案是 ${q.answer}。`}
                </p>
              )}
            </fieldset>
          )
        })}
      </section>

      <p>
        <Link to="/">返回首页</Link>
      </p>
    </article>
  )
}

export default WebHistory
