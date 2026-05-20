const servers = [
  {
    name: 'Los Santos One',
    type: 'GTA 5 RP',
    online: 941,
    max: 1000,
    status: 'Premium',
    district: 'Vinewood / Rockford',
  },
  {
    name: 'San Andreas Classic',
    type: 'SAMP / CRMP',
    online: 612,
    max: 800,
    status: 'Hot',
    district: 'Ganton / Grove Street',
  },
  {
    name: 'Vice Neon',
    type: 'Role Play',
    online: 428,
    max: 700,
    status: 'New',
    district: 'Downtown LS',
  },
]

const news = [
  {
    title: 'Открытие ночного сезона',
    date: '20 мая',
    text: 'Новые фракции, бизнесы, гонки по Los Santos и ежедневные RP-квесты.',
  },
  {
    title: 'Обновление автосалона',
    date: '18 мая',
    text: 'Добавлены спорткары, тюнинг в стиле GTA Online и неоновые винилы.',
  },
  {
    title: 'Бонус новичкам',
    date: '15 мая',
    text: 'Стартовый капитал, кейс с одеждой и ускоренная прокачка профессий.',
  },
]

const shopItems = ['VIP Diamond', 'Premium Cars', 'Семейный дом', 'Battle Pass']

function App() {
  const totalOnline = servers.reduce((sum, server) => sum + server.online, 0)

  return (
    <div className="min-h-screen overflow-hidden bg-[#050511] text-white">
      <div className="loader fixed inset-0 z-50 grid place-items-center bg-[#050511]">
        <div className="relative text-center">
          <div className="mx-auto mb-6 h-20 w-20 rounded-full border-2 border-cyan-300/20 border-t-cyan-300 shadow-[0_0_45px_rgba(34,211,238,.8)]" />
          <p className="font-display text-3xl font-black tracking-[.35em] text-white drop-shadow-[0_0_20px_rgba(168,85,247,.9)]">
            WNZIX RP
          </p>
          <span className="mt-3 block text-xs uppercase tracking-[.5em] text-cyan-200">
            loading los santos
          </span>
        </div>
      </div>

      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(124,58,237,.35),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(14,165,233,.28),transparent_28%),linear-gradient(180deg,rgba(2,6,23,.28),#050511_78%)]" />
        <div className="absolute inset-0 bg-city opacity-45" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,transparent_95%)]" />
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-fuchsia-600/30 blur-3xl" />
        <div className="absolute -right-32 top-52 h-96 w-96 rounded-full bg-cyan-500/25 blur-3xl" />
      </div>

      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-black/35 backdrop-blur-2xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-300/40 bg-white/10 font-display text-xl font-black text-cyan-200 shadow-neon">
              W
            </span>
            <span>
              <span className="block font-display text-xl font-black tracking-widest">
                WNZIX RP
              </span>
              <span className="block text-[10px] uppercase tracking-[.38em] text-fuchsia-200">
                gta role play
              </span>
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-[.22em] text-slate-300 md:flex">
            <a className="nav-link" href="#servers">
              Серверы
            </a>
            <a className="nav-link" href="#register">
              Регистрация
            </a>
            <a className="nav-link" href="#donate">
              Донат
            </a>
            <a className="nav-link" href="#news">
              Новости
            </a>
          </div>
          <a className="btn-secondary hidden sm:inline-flex" href="#discord">
            Discord
          </a>
        </nav>
      </header>

      <main className="relative z-10">
        <section
          id="home"
          className="relative flex min-h-screen items-center px-5 pb-20 pt-32 lg:px-8"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[.32em] text-cyan-100 shadow-[0_0_25px_rgba(34,211,238,.28)]">
                GTA 5 Online inspired server
              </div>
              <h1 className="font-display text-5xl font-black uppercase leading-[.9] tracking-tight text-white drop-shadow-[0_0_30px_rgba(168,85,247,.65)] sm:text-7xl lg:text-8xl">
                Los Santos
                <span className="block bg-gradient-to-r from-cyan-200 via-fuchsia-300 to-blue-400 bg-clip-text text-transparent">
                  Night Role Play
                </span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                Премиальный GTA San Andreas / GTA 5 RP проект с ночным городом,
                неоновыми машинами, бандами, бизнесами, фракциями и атмосферой
                GTA Online.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a className="btn-primary" href="#register">
                  Начать играть
                </a>
                <a className="btn-ghost" href="#servers">
                  Смотреть серверы
                </a>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-3 sm:max-w-xl">
                <div className="stat-card">
                  <span>{totalOnline}</span>
                  <p>онлайн</p>
                </div>
                <div className="stat-card">
                  <span>3</span>
                  <p>сервера</p>
                </div>
                <div className="stat-card">
                  <span>24/7</span>
                  <p>игра</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-fuchsia-600/35 via-cyan-400/25 to-blue-700/35 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/10 p-3 shadow-[0_30px_120px_rgba(0,0,0,.6)] backdrop-blur-2xl">
                <div className="hero-card min-h-[520px] rounded-[2rem] p-6">
                  <div className="flex justify-between">
                    <span className="rounded-full bg-black/45 px-4 py-2 text-xs font-black uppercase tracking-[.28em] text-cyan-100 backdrop-blur">
                      LS Customs
                    </span>
                    <span className="rounded-full bg-fuchsia-500/25 px-4 py-2 text-xs font-black uppercase tracking-[.28em] text-fuchsia-100">
                      Online
                    </span>
                  </div>
                  <div className="absolute bottom-8 left-6 right-6 rounded-3xl border border-white/15 bg-black/45 p-5 backdrop-blur-xl">
                    <p className="text-sm uppercase tracking-[.35em] text-cyan-200">
                      night city pass
                    </p>
                    <h2 className="mt-2 font-display text-4xl font-black">
                      Skyline, supercars, RP
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servers" className="section">
          <div className="section-heading">
            <p>Выбери свой город</p>
            <h2>Список серверов</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {servers.map((server) => (
              <article className="glass-card group" key={server.name}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[.28em] text-cyan-200">
                      {server.type}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-black">
                      {server.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-fuchsia-300/40 bg-fuchsia-400/15 px-3 py-1 text-xs font-black uppercase text-fuchsia-100">
                    {server.status}
                  </span>
                </div>
                <p className="mt-5 text-slate-300">{server.district}</p>
                <div className="mt-8">
                  <div className="mb-3 flex justify-between text-sm text-slate-300">
                    <span>Игроки онлайн</span>
                    <span className="font-bold text-white">
                      {server.online}/{server.max}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400 shadow-[0_0_25px_rgba(34,211,238,.75)]"
                      style={{ width: `${(server.online / server.max) * 100}%` }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="register" className="section grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="glass-card">
            <p className="eyebrow">Быстрый старт</p>
            <h2 className="mt-3 font-display text-4xl font-black uppercase sm:text-5xl">
              Регистрация за 60 секунд
            </h2>
            <p className="mt-5 text-slate-300">
              Создай аккаунт, скачай GTA, подключись к лаунчеру и заходи в
              ночной Los Santos. Поддерживаем классический San Andreas и GTA 5
              RP формат.
            </p>
          </div>
          <form className="glass-card grid gap-4">
            <input aria-label="Никнейм" placeholder="Никнейм" type="text" />
            <input aria-label="Email" placeholder="Email" type="email" />
            <select aria-label="Выбор сервера" defaultValue="">
              <option value="" disabled>
                Выбери сервер
              </option>
              {servers.map((server) => (
                <option key={server.name}>{server.name}</option>
              ))}
            </select>
            <button className="btn-primary w-full justify-center" type="button">
              Создать аккаунт
            </button>
          </form>
        </section>

        <section id="donate" className="section">
          <div className="section-heading">
            <p>Premium store</p>
            <h2>Донат магазин</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shopItems.map((item, index) => (
              <article className="shop-card" key={item}>
                <span>0{index + 1}</span>
                <h3>{item}</h3>
                <p>Эксклюзивный стиль, ускоренный прогресс и премиум бонусы.</p>
              </article>
            ))}
          </div>
        </section>

        <section id="news" className="section">
          <div className="section-heading">
            <p>Project feed</p>
            <h2>Новости проекта</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {news.map((item) => (
              <article className="glass-card" key={item.title}>
                <span className="text-sm font-black uppercase tracking-[.3em] text-fuchsia-200">
                  {item.date}
                </span>
                <h3 className="mt-4 font-display text-2xl font-black">
                  {item.title}
                </h3>
                <p className="mt-4 text-slate-300">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="discord" className="section">
          <div className="overflow-hidden rounded-[2.5rem] border border-cyan-300/25 bg-gradient-to-br from-cyan-400/15 via-fuchsia-500/15 to-blue-700/20 p-8 text-center shadow-[0_0_80px_rgba(124,58,237,.35)] backdrop-blur-2xl sm:p-12">
            <p className="eyebrow">Join community</p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-black uppercase sm:text-6xl">
              Залетай в Discord и начни RP-историю сегодня
            </h2>
            <a className="btn-primary mt-8" href="https://discord.com" target="_blank">
              Открыть Discord
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black/45 px-5 py-10 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 WNZIX RP. Premium GTA Role Play project.</p>
          <div className="flex gap-5">
            <a href="#home">Главная</a>
            <a href="#donate">Донат</a>
            <a href="#discord">Discord</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
