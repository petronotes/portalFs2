"use client";

import { useEffect, useState } from "react";

type IconName = "home" | "users" | "calendar" | "folder" | "expert" | "school" | "macro" | "question" | "forum" | "search" | "bell" | "arrow" | "message" | "profile" | "check";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9 21v-7h6v7"/></>,
    users: <><circle cx="9" cy="8" r="3.5"/><path d="M3 20c.5-4.2 2.4-6.3 6-6.3s5.5 2.1 6 6.3"/><path d="M15.3 5.2a3.5 3.5 0 0 1 0 5.7M16 14c3 .2 4.7 2.2 5 5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></>,
    folder: <><path d="M3 6.5h7l2 2H21v10.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 10h18"/></>,
    expert: <><circle cx="12" cy="8" r="4"/><path d="M4.5 21c.6-5.2 3-7.7 7.5-7.7s6.9 2.5 7.5 7.7"/><path d="m18.5 4 .7 1.4 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2Z"/></>,
    school: <><path d="m3 9 9-5 9 5-9 5Z"/><path d="M6 11.2V17c3.2 2.5 8.8 2.5 12 0v-5.8M21 9v7"/></>,
    macro: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M17.5 14v7M14 17.5h7"/></>,
    question: <><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"/><path d="M9.7 9a2.4 2.4 0 1 1 3.4 2.2c-.8.4-1.1 1-1.1 1.8M12 17h.01"/></>,
    forum: <><path d="M4 4h16v12H9l-5 4Z"/><path d="M8 9h8M8 12h5"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    message: <><path d="M4 5h16v12H8l-4 4Z"/><path d="M8 9h8M8 13h5"/></>,
    profile: <><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-5 3.5-7.5 8-7.5S19.2 16 20 21"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const navItems: { label: string; icon: IconName; active?: boolean }[] = [
  { label: "Главная", icon: "home", active: true }, { label: "Моё сообщество", icon: "users" },
  { label: "События", icon: "calendar" }, { label: "Материалы", icon: "folder" }, { label: "Эксперты", icon: "expert" },
];
const serviceItems: { label: string; icon: IconName }[] = [
  { label: "Онлайн-школа", icon: "school" }, { label: "Магазин макросов", icon: "macro" }, { label: "Мои запросы", icon: "question" },
];
const quickActions: { title: string; text: string; icon: IconName; tone: string }[] = [
  { title: "Форум геологов", text: "Обсуждения и вопросы", icon: "forum", tone: "gold" },
  { title: "Эксперты", text: "Найти специалиста", icon: "expert", tone: "blue" },
  { title: "Материалы ФС", text: "Методики и шаблоны", icon: "folder", tone: "green" },
  { title: "Задать вопрос", text: "Получить помощь ФС", icon: "question", tone: "violet" },
];

const events = [
  { day: "28", month: "авг", time: "11:00", title: "Семинар ФС «Геология»", community: "Геология", format: "Онлайн" },
  { day: "03", month: "сен", time: "14:00", title: "Открытая лекция ФС «Петрофизика»", community: "Петрофизика", format: "ВКС" },
  { day: "11", month: "сен", time: "10:00", title: "Круглый стол лидеров сообществ", community: "Все ФС", format: "Гибрид" },
  { day: "24", month: "сен", time: "15:30", title: "Разбор профессиональных вопросов геологов", community: "Геология", format: "Онлайн" },
  { day: "08", month: "окт", time: "13:00", title: "Демонстрация новых макросов", community: "ИТ", format: "ВКС" },
  { day: "20", month: "окт", time: "11:00", title: "Экспертная встреча ФС «Геология»", community: "Геология", format: "Онлайн" },
];

const news = [
  { date: "Сегодня", tag: "Материалы", title: "Обновлён раздел методических материалов сообщества", text: "Новые документы собраны в профильной папке ФС «Геология»." },
  { date: "3 дня назад", tag: "События", title: "Опубликован календарь встреч на сентябрь", text: "В календарь добавлены открытые лекции и рабочие семинары." },
  { date: "12 августа", tag: "Эксперты", title: "Обновлён список профильных экспертов", text: "В карточках экспертов доступны направления и способы связи." },
];

function MiniMonth({ label, month, eventDays }: { label: string; month: number; eventDays: number[] }) {
  const total = new Date(2026, month + 1, 0).getDate();
  const offset = (new Date(2026, month, 1).getDay() + 6) % 7;
  const cells = [...Array(offset).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  return (
    <div className="mini-month">
      <strong>{label}</strong>
      <div className="weekdays">{["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => <span key={day}>{day}</span>)}</div>
      <div className="month-days">{cells.map((day, index) => day ? <span key={day} className={eventDays.includes(day) ? "event-day" : ""}>{day}</span> : <span key={`blank-${index}`}/>)}</div>
    </div>
  );
}

export default function Home() {
  const [toast, setToast] = useState("");
  const [eventFilter, setEventFilter] = useState<"all" | "mine">("all");
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(""), 2600); return () => window.clearTimeout(timer); }, [toast]);
  const announce = (name: string) => setToast(`Раздел «${name}» открыт в демонстрационном режиме`);
  const visibleEvents = eventFilter === "mine" ? events.filter((event) => event.community === "Геология") : events;

  return (
    <div className="portal-shell">
      <aside className="sidebar" aria-label="Основная навигация">
        <div className="brand"><span className="brand-mark" aria-hidden="true"><i/><i/><i/></span><span><strong>РН-ГИР</strong><small>Функциональные сообщества</small></span></div>
        <nav className="nav-block"><p className="nav-label">Портал</p>{navItems.map((item) => <button className={`nav-item ${item.active ? "active" : ""}`} key={item.label} onClick={() => announce(item.label)}><Icon name={item.icon}/><span>{item.label}</span></button>)}</nav>
        <nav className="nav-block services-nav"><p className="nav-label">Сервисы</p>{serviceItems.map((item) => <button className="nav-item" key={item.label} onClick={() => announce(item.label)}><Icon name={item.icon}/><span>{item.label}</span></button>)}</nav>
        <div className="sidebar-help"><span className="help-icon"><Icon name="question" size={18}/></span><div><strong>Нужна помощь?</strong><button onClick={() => announce("Поддержка портала")}>Написать куратору</button></div></div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <label className="search-box"><Icon name="search" size={19}/><input aria-label="Поиск по порталу" placeholder="Поиск по материалам, экспертам и событиям"/><kbd>Ctrl K</kbd></label>
          <div className="top-actions"><span className="demo-badge">Демонстрационный макет</span><button className="icon-button" aria-label="Уведомления" onClick={() => announce("Уведомления")}><Icon name="bell" size={20}/><span className="notification-dot"/></button><button className="profile-button" onClick={() => announce("Профиль сотрудника")}><span className="avatar">АА</span><span className="profile-copy"><strong>Александр Акиньшин</strong><small>Тюменский офис</small></span></button></div>
        </header>

        <main className="main-content">
          <section className="welcome-row"><div><p className="eyebrow">Главная</p><h1>Добрый день, Александр</h1><p>Всё важное по вашему функциональному сообществу в одном месте.</p></div><button className="outline-button" onClick={() => announce("Настройки главной страницы")}>Настроить главную</button></section>

          <section className="community-card">
            <div className="community-main"><div className="community-heading"><div className="community-symbol" aria-hidden="true">Г</div><div><span className="membership"><Icon name="check" size={14}/> Вы состоите в ФС</span><h2>Геология</h2><p>ГРР, сопровождение разработки, подсчёт запасов, литология, седиментология и гидрогеология</p></div></div><div className="sync-note"><span className="sync-dot"/> Данные получены из личного кабинета</div></div>
            <div className="community-people">
              <article className="person-card"><span className="person-avatar leader-avatar">ВА</span><div><small>Лидер ФС</small><strong>Аксарин Владимир Анатольевич</strong><span>Контакты из справочника сотрудников</span></div><div className="person-actions"><button aria-label="Написать лидеру" onClick={() => announce("Сообщение лидеру")}><Icon name="message" size={17}/></button><button aria-label="Открыть профиль лидера" onClick={() => announce("Профиль лидера")}><Icon name="profile" size={17}/></button></div></article>
              <article className="person-card empty-person"><span className="person-avatar"><Icon name="users" size={20}/></span><div><small>Заместитель лидера</small><strong>Не указан</strong><span>Информация появится после назначения</span></div></article>
            </div>
          </section>

          <section className="quick-grid" aria-label="Быстрый доступ">{quickActions.map((item) => <button className="quick-card" key={item.title} onClick={() => announce(item.title)}><span className={`quick-icon ${item.tone}`}><Icon name={item.icon}/></span><span><strong>{item.title}</strong><small>{item.text}</small></span><Icon name="arrow" size={18}/></button>)}</section>

          <section className="dashboard-grid">
            <article className="panel events-panel">
              <div className="panel-heading">
                <div><span className="section-kicker">25 августа — 25 октября</span><h3>Календарь событий</h3></div>
                <div className="segmented" aria-label="Фильтр событий"><button className={eventFilter === "all" ? "selected" : ""} onClick={() => setEventFilter("all")}>Все ФС</button><button className={eventFilter === "mine" ? "selected" : ""} onClick={() => setEventFilter("mine")}>Моё ФС</button></div>
              </div>
              <div className="calendar-layout">
                <div className="months"><MiniMonth label="Сентябрь 2026" month={8} eventDays={[3, 11, 24]}/><MiniMonth label="Октябрь 2026" month={9} eventDays={[8, 20]}/></div>
                <div className="agenda">
                  {visibleEvents.slice(0, 4).map((event) => (
                    <button className="event-row" key={`${event.day}-${event.month}-${event.title}`} onClick={() => announce(event.title)}>
                      <span className="event-date"><strong>{event.day}</strong><small>{event.month}</small></span>
                      <span className="event-copy"><small>{event.time} · {event.format}</small><strong>{event.title}</strong><em>{event.community}</em></span>
                      <Icon name="arrow" size={16}/>
                    </button>
                  ))}
                  <button className="text-link" onClick={() => announce("Полный календарь")}>Показать весь календарь <Icon name="arrow" size={15}/></button>
                </div>
              </div>
            </article>

            <aside className="side-stack">
              <article className="panel services-panel">
                <div className="panel-heading compact"><div><span className="section-kicker">Обучение и инструменты</span><h3>Полезные сервисы</h3></div></div>
                <button className="service-card" onClick={() => announce("Онлайн-школа")}><span className="service-icon school-tone"><Icon name="school"/></span><span><strong>Онлайн-школа</strong><small>Лекции, тесты и учебные материалы</small></span><Icon name="arrow" size={17}/></button>
                <button className="service-card" onClick={() => announce("Магазин макросов")}><span className="service-icon macro-tone"><Icon name="macro"/></span><span><strong>Магазин макросов</strong><small>Готовые инструменты для рабочих задач</small></span><Icon name="arrow" size={17}/></button>
              </article>

              <article className="panel requests-panel">
                <div className="request-top"><span className="request-icon"><Icon name="question"/></span><span><small>Мои запросы в ФС</small><strong>Открытых запросов нет</strong></span></div>
                <p>Здесь будет виден статус вопросов, переданных экспертам сообщества.</p>
                <button onClick={() => announce("Новый вопрос экспертам")}>Задать вопрос экспертам</button>
              </article>
            </aside>
          </section>

          <section className="panel news-panel">
            <div className="panel-heading"><div><span className="section-kicker">Выбранное сообщество</span><h3>Новости ФС «Геология»</h3></div><button className="text-link top-link" onClick={() => announce("Все новости")}>Все новости <Icon name="arrow" size={15}/></button></div>
            <div className="news-grid">{news.map((item) => <button className="news-card" key={item.title} onClick={() => announce(item.title)}><span className="news-meta"><em>{item.tag}</em>{item.date}</span><strong>{item.title}</strong><p>{item.text}</p><span className="read-more">Подробнее <Icon name="arrow" size={14}/></span></button>)}</div>
          </section>

          <section className="feedback-strip">
            <div><span className="feedback-icon"><Icon name="message"/></span><span><strong>Не нашли нужную информацию?</strong><small>Предложите материал, событие или улучшение для портала.</small></span></div>
            <button onClick={() => announce("Обратная связь")}>Написать куратору</button>
          </section>
          <section className="next-section-note"><span>Данные на странице условные и используются только для демонстрации макета.</span></section>
        </main>
      </div>
      {toast && <div className="toast" role="status"><Icon name="check" size={17}/>{toast}</div>}
    </div>
  );
}
