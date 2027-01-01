/* Экраны и переходы */
(A => {
  'use strict';
  const T = A.tg, Y = A.yo, main = document.querySelector('main'), nav = document.querySelector('.tabs'), P = T.load(); P.done = P.done || {}; let stack = [{ v: 'home' }];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cur = () => stack[stack.length - 1], total = A.trainers.reduce((n, t) => n + t.lessons, 0), word = '<svg class="word" viewBox="24 -285 2198 376" role="img" aria-label="Тренажёрка"><use href="#logo-word" x="24" y="-285" width="2198" height="376"/></svg>';
  const date = () => new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' });
  const SIG = '<svg class="sig" viewBox="0 0 74 30" aria-hidden="true"><path d="M3 21C9 3 17 1 15 13s9-13 13-5-4 13 5 7 9-11 14-4 9 3 14-5M22 25c14-4 30-5 44-3"/></svg>';
  /* Кнопка «Написать нам» и всё, что просит написать, появляются, когда в config.js вписан ник */
  const ask = (text, label = 'Написать нам') => (A.contact ? `<button type="button" class="b1 wide" data-ask="${esc(text)}">${label}</button>` : ''), reach = () => !!(A.contact || A.channel);
  const band = (h, p, extra = '') => `<header class="band"><div class="in">${T.in() || stack.length < 2 ? '' : '<button type="button" class="backl" data-back>Назад</button>'}<h1>${h}</h1>${p ? `<p>${p}</p>` : ''}${extra}</div></header>`;

  const zach = fresh => `<section class="zach" aria-label="Зачётка"><div class="cover"><b>Зачётка</b><span class="pen">${esc(T.name() || 'гость')}</span></div>
    <table><thead><tr><th>Предмет</th><th>Отметка</th><th>Подпись</th></tr></thead><tbody>${A.trainers.map(t => { const d = P.done[t.id]; return `<tr class="${fresh === t.id ? 'fresh' : ''}"><th scope="row">${t.name}</th>${d ? `<td><span class="pen mark-z">зачт.</span><small>${esc(d)}</small></td><td>${SIG}</td>` : `<td colspan="2"><button type="button" class="b3" data-try="${t.id}">Сдать зачёт</button></td>`}</tr>`; }).join('')}</tbody></table></section>`;

  const V = {
    home: () => `<section class="hero"><div class="in">${Y.seal()}${word}<h1 class="lede">Тренажёры, на которых предмет становится понятным. С&nbsp;нуля и&nbsp;простыми словами.</h1>
        <button type="button" class="bw" data-go="try">Попробовать за минуту</button><button type="button" class="bl" data-go="list">Какие есть тренажёры</button></div></section>
      <div class="in page">
        <section><h2>Кто мы</h2><p>Мы делаем онлайн-тренажёры по учебным предметам. Сначала короткое объяснение, потом задание, и&nbsp;мы сразу показываем, где ошибка и&nbsp;почему.</p></section>
        <section class="sheet fix" aria-label="Исправь ошибку"><p class="sum"><span>2 + 2 =</span><button type="button" data-step="-1" aria-label="Меньше">−</button><output data-sum>5</output><button type="button" data-step="1" aria-label="Больше">+</button></p><p class="pen no" data-sumsay>почти! исправь</p></section>
        <section><h2>Как это работает</h2><ol class="how">
          <li><b>Объясняем с нуля</b><span>Короткими шагами и обычными словами. Можно не знать вообще ничего.</span></li>
          <li><b>Даём решить</b><span>Сразу, на простом примере. Потом на таком же, но с другими числами.</span></li>
          <li><b>Проверяем каждый шаг</b><span>Ошибка? Покажем, где именно. Тут за это не ругают.</span></li>
          <li><b>Помогаем запомнить</b><span>Повторение, шпаргалка и прогресс: видно, что уже сдано.</span></li></ol></section>
        <section><h2>Что у нас есть</h2><ul class="rows">${A.trainers.map(t => `<li><button type="button" data-open="${t.id}"><b>${t.name}</b><small>${t.lessons} ${t.unit}</small></button></li>`).join('')}</ul></section>
        <section><h2>Попробуй и получи зачёт</h2><p>Три коротких задания на предмет. Справишься, поставим зачёт.</p>${zach()}</section>
      </div>`,
    list: () => `${band('Тренажёры', `${A.trainers.length} предмета, ${total} уроков. Выбирай, что качать.`)}<div class="in page">${A.trainers.map(t => `<button type="button" class="card" data-open="${t.id}"><span class="ic">${ICON[t.id]}</span><span><b>${t.name}</b><span>${t.line}</span><small>${t.lessons} ${t.unit}</small></span></button>`).join('')}${A.contact ? `
        <section class="sheet other"><h2>Нужно другое?</h2><p>Есть предмет, тема или билет, которых тут нет? Напиши, что нужно разобрать.</p>${ask('Привет! Нужен тренажёр по предмету: ')}</section>` : ''}</div>`,
    item: ({ id }) => { const t = A.byId[id]; return `${band(t.name, t.line)}<div class="in page"><section><h2>Что внутри</h2><ul class="topics">${t.topics.map(([n, k]) => `<li><span>${n}</span><small>${k} ${k % 10 === 1 && k !== 11 ? 'урок' : k % 10 > 1 && k % 10 < 5 && (k < 10 || k > 20) ? 'урока' : 'уроков'}</small></li>`).join('')}</ul></section>
        <section><h2>Что умеет</h2><ul class="ticks">${t.has.map(x => `<li>${x}</li>`).join('')}</ul></section>
        <section class="acts">${ask(`Привет! Интересует тренажёр: ${t.name}.`, 'Хочу этот тренажёр')}<button type="button" class="b2 wide" data-try="${t.id}">${P.done[t.id] ? 'Решить задания ещё раз' : 'Попробовать три задания'}</button></section></div>`; },
    try: () => `${band('Попробуй', 'Три задания на предмет, около минуты. Ошибаться можно.')}<div class="in page">${A.trainers.map(t => `<button type="button" class="card" data-try="${t.id}"><span class="ic">${ICON[t.id]}</span><span><b>${t.try}</b><span>${t.name}</span>${P.done[t.id] ? '<small class="pen">зачтено</small>' : '<small>3 задания</small>'}</span></button>`).join('')}${zach()}</div>`,
    demo: ({ id }) => `<header class="band slim"><div class="in">${T.in() ? '' : '<button type="button" class="backl" data-back>Назад</button>'}<h1>${A.byId[id].try}</h1>${Y.mark()}</div></header><div class="in page play-box" data-demo></div>`,
    pass: ({ id }) => { const t = A.byId[id], left = A.trainers.filter(x => !P.done[x.id]); return `<section class="hero pass"><div class="in">${Y.seal('stamp')}<h1 class="pen">Зачтено!</h1><p>Так устроен весь тренажёр: ${t.lessons} ${t.unit}, от простого к сложному.</p></div></section><div class="in page">${zach(id)}
        <section class="acts">${left.length ? `<button type="button" class="b1 wide" data-try="${left[0].id}">Дальше: ${left[0].try.toLowerCase()}</button>` : ask(`Привет! Все три зачёта сданы. Интересует тренажёр: ${t.name}.`)}<button type="button" class="b2 wide" data-open="${id}">Что внутри тренажёра</button></section></div>`; },
    talk: () => `${reach() ? band('На связи', 'Спроси что угодно: про предмет, доступ или свою тему.') : band('Вопросы', 'Коротко о том, что спрашивают чаще всего.')}<div class="in page">${reach() || A.link ? `<section class="acts">${ask('Привет! Пишу из приложения «Тренажёрка». ')}${A.channel ? '<button type="button" class="b2 wide" data-channel>Наш канал</button>' : ''}${A.link ? '<button type="button" class="b2 wide" data-share>Показать другу</button>' : ''}</section>` : ''}
        <section>${reach() ? '<h2>Частые вопросы</h2>' : ''}${A.faq.map(([q, a, alone]) => `<details><summary>${q}</summary><p>${A.contact || !alone ? a : alone}</p></details>`).join('')}</section><p class="soft legal">Голос в заданиях по английскому: Kokoro, лицензия Apache 2.0.</p></div>`,
  };
  const ICON = {
    math: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 10h-8v44h8M46 10h8v44h-8"/><text x="18" y="30">3</text><text x="36" y="30">1</text><text x="18" y="50">2</text><text x="36" y="50">4</text></svg>',
    micro: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 8v46h46"/><path class="r" d="M16 46C30 42 42 30 50 14"/><path d="M16 14c8 16 20 28 34 32"/><circle class="r f" cx="33.5" cy="35" r="4"/></svg>',
    english: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 12h40a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H28L16 56V46h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><text x="21" y="37">Hi!</text></svg>',
  };
  const TABS = [['home', 'О нас', '<path d="M12 3.5c5 0 9 3.6 9 8s-4 8-9 8c-1.2 0-2.3-.2-3.3-.6L4 20.500l1.300-3.600C3.900 15.500 3 13.600 3 11.500c0-4.400 4-8 9-8z"/><path d="M14.500 8.500H10v6h4.500M10 11.500h3.500"/>'], ['list', 'Тренажёры', '<path d="M2.500 9.500v5M5.500 7v10M18.500 7v10M21.500 9.500v5M5.500 12h13"/>'], ['try', 'Попробовать', '<path d="M4 20l1-4.500L16.500 4 20 7.500 8.500 19 4 20zM14 6.500L17.500 10"/>'], ['talk', reach() ? 'Связь' : 'Вопросы', reach() ? '<path d="M21 4L3 11.500l6 2.200L18 7l-7 8 .2 5 3-3.600 4.300 3.100L21 4z"/>' : '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.700c0-1.500 1.100-2.400 2.500-2.400s2.400.9 2.400 2.200c0 1.900-2.500 2-2.500 3.900M12 16.400v.1"/>']];
  const root = { item: 'list', demo: 'try', pass: 'try' };

  const draw = () => {
    const c = cur(), tab = root[c.v] || c.v; document.body.dataset.v = c.v; main.innerHTML = V[c.v](c); nav.hidden = c.v === 'demo';
    nav.innerHTML = TABS.map(([id, t, d]) => `<button type="button" data-go="${id}"${id === tab ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</button>`).join('');
    T.back(stack.length > 1 ? back : null); scrollTo(0, 0);
    if (c.v === 'demo') A.demo.open(main.querySelector('[data-demo]'), c.id, { title: () => scrollTo(0, 0), done: () => { P.done[c.id] = date(); T.save(P); stack = [{ v: 'try' }, { v: 'pass', id: c.id }]; draw(); A.yo.react(true); T.buzz('success'); } });
  };
  /* Обновить экран, не сбивая человека: пробу не начинать заново, прокрутку не трогать */
  let moved = false; const redraw = () => { if (cur().v === 'demo') return T.back(stack.length > 1 ? back : null); const y = scrollY; draw(); scrollTo(0, y); };
  const back = () => { if (stack.length > 1) stack.pop(); draw(); };
  const go = (v, id) => { if (id) stack.push({ v, id }); else stack = [{ v }]; draw(); };
  const link = (nick, text) => `https://t.me/${nick}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; moved = true; if (b.closest('[data-demo]')) return; const d = b.dataset;
    if (d.go) { T.buzz('tap'); go(d.go); } else if (d.open) go('item', d.open); else if (d.try) go('demo', d.try); else if ('back' in d) back();
    else if (d.ask !== undefined) T.open(link(A.contact, d.ask)); else if ('channel' in d) T.open(link(A.channel));
    else if ('share' in d) T.open(`https://t.me/share/url?url=${encodeURIComponent(A.link)}&text=${encodeURIComponent('Тренажёры по учёбе с нуля: можно попробовать за минуту')}`);
    else if (d.step) { const o = main.querySelector('[data-sum]'), s = main.querySelector('[data-sumsay]'), n = Math.max(0, Math.min(9, +o.textContent + +d.step)), ok = n === 4; o.textContent = n; s.textContent = ok ? 'верно!' : Math.abs(n - 4) === 1 ? 'почти! исправь' : 'дальше от ответа'; s.className = `pen ${ok ? 'ok' : 'no'}`; T.buzz(ok ? 'success' : 'tap'); if (ok) Y.react(true); }
  });
  /* Ссылка вида t.me/бот/app?startapp=micro открывает сразу нужный экран */
  const jump = () => { const p = T.start().toLowerCase(); if (A.byId[p]) { stack = [{ v: 'list' }, { v: 'item', id: p }]; } else if (/^(list|try|talk)$/.test(p)) stack = [{ v: p }]; else if (/^demo-(math|micro|english)$/.test(p)) stack = [{ v: 'try' }, { v: 'demo', id: p.slice(5) }]; };
  jump(); draw();
  T.ready(() => { if (moved || scrollY > 8) redraw(); else { jump(); draw(); } T.paint(); T.cloud(o => { let n = 0; for (const [k, v] of Object.entries(o.done || {})) if (A.byId[k] && !P.done[k]) { P.done[k] = String(v).slice(0, 10); n++; } if (n) { T.save(P); redraw(); } }); });
})(window.APP);
