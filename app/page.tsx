const skills = ["React / Next.js", "Node.js / API", "Open to work"];

const projects = [
  {
    number: "01",
    name: "NEXUS",
    type: "Web application",
    description:
      "Панель управления задачами, командой и сроками с понятной аналитикой и быстрым поиском.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    accent: "acid",
  },
  {
    number: "02",
    name: "PULSE",
    type: "Analytics dashboard",
    description:
      "Интерфейс для мониторинга ключевых показателей, событий и пользовательской активности.",
    stack: ["React", "Node.js", "REST API"],
    accent: "orange",
  },
  {
    number: "03",
    name: "CORE",
    type: "Service platform",
    description:
      "Сервисная платформа с ролевым доступом, каталогом данных и удобной административной частью.",
    stack: ["Next.js", "Express", "Docker"],
    accent: "paper",
  },
];

const stackGroups = [
  { number: "01", title: "Frontend", items: "React · Next.js · TypeScript · CSS" },
  { number: "02", title: "Backend", items: "Node.js · REST API · Authentication" },
  { number: "03", title: "Data", items: "PostgreSQL · SQL · Data modeling" },
  { number: "04", title: "Delivery", items: "Git · Docker · CI/CD · Testing" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header" aria-label="Главная навигация">
        <a className="brand" href="#top" aria-label="lxrneo — на главную">
          lxrneo.dev
        </a>
        <nav className="main-nav" aria-label="Разделы портфолио">
          <a href="#about">Обо мне</a>
          <a href="#projects">Проекты</a>
          <a href="#stack">Стек</a>
          <a href="#contacts">Контакты</a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="corner-mark" aria-hidden="true" />
          <p className="eyebrow">Full-cycle web development</p>
          <h1 id="hero-title">
            Full-stack
            <br />
            разработчик
          </h1>
          <p className="hero-lead">
            Создаю быстрые и понятные веб-приложения — от интерфейса до API.
          </p>

          <div className="hero-actions" aria-label="Основные действия">
            <a className="brutal-button brutal-button--primary" href="#projects">
              <span>Смотреть проекты</span>
              <span className="button-icon" aria-hidden="true">→</span>
            </a>
            <a className="brutal-button" href="#contacts">
              <span>Получить резюме</span>
              <span className="button-icon" aria-hidden="true">↓</span>
            </a>
          </div>

          <ul className="skill-chips" aria-label="Ключевые компетенции">
            {skills.map((skill, index) => (
              <li key={skill}>
                <span
                  className={`chip-dot chip-dot--${index + 1}`}
                  aria-hidden="true"
                />
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-console" aria-label="Статус и специализация">
          <div className="console-art" aria-hidden="true">
            <div className="pixel-grid">
              {Array.from({ length: 16 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
            <div className="diagonal-cut" />
          </div>
          <div className="console-row">
            <span className="console-symbol console-symbol--green" aria-hidden="true">&lt;/&gt;</span>
            <strong>React / Next.js</strong>
            <span className="signal signal--green" aria-hidden="true" />
          </div>
          <div className="console-row">
            <span className="console-symbol console-symbol--orange" aria-hidden="true">&#123; &#125;</span>
            <strong>Node.js / API</strong>
            <span className="signal signal--orange" aria-hidden="true" />
          </div>
          <div className="console-row">
            <span className="console-symbol console-symbol--green" aria-hidden="true">●</span>
            <strong>Open to work</strong>
            <span className="signal signal--green" aria-hidden="true" />
          </div>
          <div className="console-footer" aria-hidden="true">
            <span className="hatch" />
            <span className="orange-block" />
            <span className="footer-square" />
          </div>
        </div>
      </section>

      <section className="content-section about-section" id="about" aria-labelledby="about-title">
        <div className="section-kicker">
          <span>01</span>
          <span>Обо мне</span>
        </div>
        <div className="about-grid">
          <h2 id="about-title">
            Думаю о продукте.
            <br />
            Пишу понятный код.
          </h2>
          <div className="about-copy">
            <p>
              Я Full-stack разработчик lxrneo. Превращаю задачу в работающий
              веб-продукт: проектирую интерфейс, собираю API и связываю всё в
              устойчивую систему.
            </p>
            <p>
              Ценю ясную архитектуру, предсказуемое поведение приложения и
              решения, которые удобно развивать после запуска.
            </p>
          </div>
        </div>
        <div className="principles" aria-label="Принципы работы">
          <div><strong>UI</strong><span>Понятно пользователю</span></div>
          <div><strong>API</strong><span>Надёжно внутри</span></div>
          <div><strong>SHIP</strong><span>Готово к развитию</span></div>
        </div>
      </section>

      <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading-row">
          <div className="section-kicker">
            <span>02</span>
            <span>Selected work</span>
          </div>
        </div>
        <h2 className="section-title" id="projects-title">Проекты</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className={`project-card project-card--${project.accent}`} key={project.number}>
              <div className="project-topline">
                <span>DEMO CASE / {project.number}</span>
                <span>{project.type}</span>
              </div>
              <div className="project-visual" aria-hidden="true">
                <span className="project-glyph">{project.number}</span>
                <span className="project-cross">+</span>
              </div>
              <div className="project-body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul aria-label={`Стек проекта ${project.name}`}>
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="project-status">
                <span>Ссылка будет добавлена</span>
                <span aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section stack-section" id="stack" aria-labelledby="stack-title">
        <div className="section-kicker section-kicker--light">
          <span>03</span>
          <span>Технический стек</span>
        </div>
        <div className="stack-heading">
          <h2 id="stack-title">Инструменты,<br />которые решают задачи.</h2>
          <p>
            Подбираю технологии под продукт, а не наоборот. Основа — типизированный
            код, ясные контракты и проверяемое поведение.
          </p>
        </div>
        <div className="stack-list">
          {stackGroups.map((group) => (
            <article key={group.number}>
              <span>{group.number}</span>
              <h3>{group.title}</h3>
              <p>{group.items}</p>
              <span aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section process-section" aria-labelledby="process-title">
        <div className="section-kicker">
          <span>04</span>
          <span>Как работаю</span>
        </div>
        <h2 className="section-title" id="process-title">От задачи до релиза</h2>
        <ol className="process-list">
          <li><span>01</span><strong>Разбираю задачу</strong><p>Фиксирую цель, сценарии и ограничения.</p></li>
          <li><span>02</span><strong>Проектирую</strong><p>Определяю структуру интерфейса и данных.</p></li>
          <li><span>03</span><strong>Разрабатываю</strong><p>Собираю функционал короткими итерациями.</p></li>
          <li><span>04</span><strong>Проверяю</strong><p>Тестирую, оптимизирую и готовлю к запуску.</p></li>
        </ol>
      </section>

      <section className="contact-section" id="contacts" aria-labelledby="contacts-title">
        <div className="contact-copy">
          <div className="section-kicker section-kicker--light">
            <span>05</span>
            <span>Контакты</span>
          </div>
          <h2 id="contacts-title">Готов к новым задачам.</h2>
          <p>Открыт к предложениям о работе и сильным продуктовым командам.</p>
        </div>
        <div className="contact-links" aria-label="Контактные каналы">
          {[
            ["GitHub", "https://github.com/lxrneo7"],
            ["Telegram", "Ссылка будет добавлена"],
            ["Email", "Адрес будет добавлен"],
          ].map(([title, status], index) => (
            <div className={index === 1 ? "contact-card contact-card--orange" : "contact-card"} key={title}>
              <span>0{index + 1}</span>
              <strong>{title}</strong>
              <small>{status}</small>
              <span aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <strong>lxrneo.dev</strong>
        <span>Full-stack developer portfolio</span>
        <span>© 2026</span>
      </footer>
    </main>
  );
}
