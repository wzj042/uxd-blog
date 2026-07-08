import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Post.css'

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
  {
    question: '哪家公司发布了 Mosaic 之后的 Netscape Navigator？',
    options: ['微软', 'Mozilla', '网景通信公司', 'Google'],
    answer: '网景通信公司',
  },
]

function WebHistory() {
  const [selected, setSelected] = useState({})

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
        <h2>从连接到互联</h2>

        <p>
          【提问】在互联网出现之前，人们如何让不同地点的计算机共享信息？
          <br />
          【回答】1969 年，美国国防部资助的 ARPANET 实现了首个节点间的远程通信，
          让不同地点的计算机可以互相发送数据包。
          <br />
          ——解释【补充】ARPANET 最初只有几个节点，但它证明了分散式网络的可行性。
          1983 年，TCP/IP 协议族成为标准，不同网络得以互联互通，这才有了今天我们所说的互联网。
        </p>

        <p>
          【提问】为什么要有万维网？它和互联网有什么区别？
          <br />
          【回答】互联网是连接计算机的基础设施；万维网（World Wide Web）则是运行在互联网之上、
          通过超文本链接把文档连成一个全球信息网络的服务。
          <br />
          ——解释【补充】1989 年，蒂姆·伯纳斯-李在 CERN 提出万维网构想，
          目的是让全球科学家方便地共享和引用研究资料。他同时设计了 URL、HTTP 和 HTML 三个关键技术，
          让文档可以被唯一标识、传输和解析。
        </p>
      </section>

      <section>
        <h2>浏览器让网页可见</h2>

        <p>
          【提问】第一个网页浏览器长什么样？
          <br />
          【回答】1990 年，伯纳斯-李在 NeXT 计算机上开发了 WorldWideWeb，
          后来改名为 Nexus。它既是浏览器，也是网页编辑器。
          <br />
          ——解释【补充】早期的网页只有文字和链接，排版非常朴素。
          WorldWideWeb 让人们第一次可以通过点击超链接在不同页面之间跳转，
          这一交互模式至今仍是网页设计的核心。
        </p>

        <p>
          【提问】网页是什么时候开始能显示图片的？
          <br />
          【回答】1993 年，伊利诺伊大学的 Mosaic 浏览器首次实现了图片与文字在同一页面中内嵌显示。
          <br />
          ——解释【补充】Mosaic 让网页从学术论文式的纯文本，变成了图文并茂的媒体页面。
          这也激发了更多普通人上网的兴趣，推动了 Web 从实验室走向大众。
        </p>

        <p>
          【提问】浏览器大战是怎么回事？
          <br />
          【回答】1994 到 1998 年间，网景公司的 Netscape Navigator 与微软的 Internet Explorer 激烈竞争，
          双方都试图用独家功能吸引用户。
          <br />
          ——解释【补充】竞争催生了 JavaScript（网景，1995）和 CSS（W3C，1996）等重要技术，
          但也导致同一网页在不同浏览器中显示效果迥异。这段历史让开发者深刻意识到统一标准的重要性。
        </p>
      </section>

      <section>
        <h2>现代浏览器的格局</h2>

        <p>
          【提问】IE 之后，浏览器市场又发生了什么变化？
          <br />
          【回答】2004 年，Mozilla Firefox 以开源、安全和标准兼容重新点燃浏览器创新；
          2008 年，Google Chrome 凭借 V8 引擎和快速迭代迅速占领市场。
          <br />
          ——解释【补充】Chrome 的极简界面、多进程架构和自动更新机制，
          改变了人们对浏览器的期待。如今浏览器不仅是看网页的工具，
          更成为运行复杂 Web 应用的运行平台，也直接影响着 UI/UX 设计能使用哪些能力。
        </p>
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
