/* Экраны: «О нас», «Каталог», страница тренажёра, «Заказать» */
(A => {
  'use strict';
  const T = A.tg, Y = A.yo, F = A.friends, main = document.querySelector('main'), nav = document.querySelector('.tabs'); let stack = [{ v: 'about' }], moved = false, zoom = null;
  const cur = () => stack[stack.length - 1], price = k => A.prices[k].replace(/ (?=\d{3}|₽)/g, '\u00a0');
  const lessons = n => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'урок' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 'урока' : 'уроков'}`;
  const phone = A.phone;
  /* Слова с дефисом не рвутся посередине */
  const nb = s => s.replace(/[а-яё]+-[а-яё]+/gi, '<span class="nb">$&</span>');
  const band = (h, p) => `<header class="band"><div class="in">${T.in() || stack.length < 2 ? '' : '<button type="button" class="backl" data-back>Назад</button>'}<h1>${h}</h1><p>${p}</p></div></header>`;
  const arrow = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  /* Сообщения, которые уже будут вписаны в чат */
  const order = { ...Object.fromEntries(A.ways.map(w => [w.id, w.text])), claim: `Привет! Хочу забрать ${F.reward} ₽ за друга.\nИмя или ник друга: \nКуда перевести: `, review: 'Привет! Хочу оставить отзыв.\nТренажёр: \nОценка от 1 до 5: \nЧто понравилось, чего не хватило: \nКак подписать (можно без имени): ' }, want = p => `Привет! Хочу тренажёр «${p.name}».`;

  /* Пример: слева листок с заданиями, справа готовый тренажёр */
  const sample = () => { const s = A.sample, [h, ...t] = s.paper; return `<div class="shelf sky" aria-hidden="true"><div class="paper"><b>${h}</b>${t.map((x, i) => `<span><i>${i + 1}.</i>${x}</span>`).join('')}</div><svg class="into" viewBox="0 0 48 30"><path d="M3 19C12 8 26 6 40 13M30 5l11 8.500L29 22"/></svg>${phone(s.id, s.shot, 's')}</div>`; };
  const way = w => w.id === 'tasks'
    ? `<div class="case">${sample()}<div class="body"><h3>${w.about}</h3><p>${w.line}</p><div class="links"><button type="button" class="more" data-go="order" data-to="tasks">Как заказать ${arrow}</button><button type="button" class="more" data-open="${A.sample.id}">Пример ${arrow}</button></div></div></div>`
    : `<button type="button" class="way" data-go="order" data-to="${w.id}"><b>${w.about}</b><span>${w.line}</span><em>Как заказать ${arrow}</em></button>`;

  /* Оценка красной ручкой, как в тетради */
  const PEN = { 1: 'M14 19L25 9 23 45', 2: 'M12 17C14 6 31 7 29 18 28 28 15 35 11 43 18 39 25 45 33 41', 3: 'M12 12C18 5 31 8 29 17 28 23 20 25 17 25 24 24 33 27 31 36 29 46 15 46 10 39', 4: 'M25 8L10 30 34 29M28 19L25 46', 5: 'M32 9L16 10 13 26C19 20 33 21 32 33 31 45 17 47 10 39' };
  const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const pen = n => `<svg class="pen" viewBox="0 0 44 54" role="img" aria-label="Оценка ${n} из 5"><path d="${PEN[n]}"/></svg>`;
  const count = n => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'отзыв' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 'отзыва' : 'отзывов'}`;
  const tell = '<p>Напиши в&nbsp;чат пару слов: что понравилось и&nbsp;чего не&nbsp;хватило. Добавим отзыв сюда и&nbsp;подпишем, как&nbsp;скажешь. Можно без&nbsp;имени.</p><button type="button" class="b1 wide" data-ask="review">Оставить отзыв</button>';

  /* «Приведи друга»: приглашение всем и пояснение тому, кто сам пришёл от друга */
  const reward = `${F.reward}\u00a0₽`, guest = () => (F.by() ? `<p class="gift"><b>Тебя пригласил друг</b><span>Его код сам впишется в сообщение, не стирай его. Когда оплатишь, друг получит&nbsp;${reward}.</span></p>` : '');
  const invite = () => (F.on ? `<section class="sheet"><h2>Приведи друга</h2><p>Он оплатит любой тренажёр, а&nbsp;ты получишь&nbsp;${reward}.</p><button type="button" class="b2 wide" data-invite>Получить ссылку</button></section>` : '');

  const V = {
    about: () => `<section class="hero"><div class="in">${Y.seal()}<svg class="word" viewBox="24 -285 2198 376" role="img" aria-label="Тренажёрка"><use href="#logo-word" x="24" y="-285" width="2198" height="376"/></svg>
        <h1>Делаем <span class="nb">онлайн-тренажёры</span> для&nbsp;учёбы</h1><p>Готовые по предметам и на заказ: под&nbsp;твои темы или конкретные задания.</p>
        <div class="two"><button type="button" class="bw" data-go="catalog">Каталог</button><button type="button" class="bo" data-go="order">Заказать свой</button></div>
        ${F.on ? `<button type="button" class="coupon" data-invite><span>Приведи друга и&nbsp;получи&nbsp;${reward}</span>${arrow}</button>` : ''}
        <button type="button" class="fan" data-go="catalog" aria-label="Посмотреть тренажёры">${phone('math', 2, 's')}${phone('micro', 2, 's')}${phone('english', 2, 's')}</button></div></section>
      <div class="in page">
        <section><h2>Кто мы</h2><p>«Тренажёрка» превращает учебные темы и&nbsp;экзаменационные задания в <span class="nb">онлайн-тренажёры</span>. Это сайт, который объясняет с&nbsp;нуля, даёт потренироваться и&nbsp;сразу показывает, где ошибка и&nbsp;почему.</p><p>Открывается по ссылке на&nbsp;телефоне и&nbsp;компьютере, ставить ничего не&nbsp;нужно.</p></section>
        <section><h2>Кому и зачем мы нужны</h2><ul class="need">${A.need.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul></section>
        <section><h2>Что мы делаем</h2><div class="ways">
          <button type="button" class="way" data-go="catalog"><b>Готовые тренажёры</b><span>Высшая математика, микроэкономика и&nbsp;английский с&nbsp;нуля.</span><em>Смотреть каталог ${arrow}</em></button>
          ${A.ways.map(way).join('')}</div></section>
        <section><h2>Что можем сделать для тебя</h2><p>Предмет может быть любым. Вот из чего собираем тренажёр:</p><ul class="ticks">${A.can.map(x => `<li>${x}</li>`).join('')}</ul></section>${invite()}
      </div>`,
    catalog: () => `${band('Каталог', 'Готовые тренажёры. Нажми на любой, чтобы посмотреть снимки и что внутри.')}<div class="in page cards">${A.products.map(p => `<button type="button" class="prod" data-open="${p.id}"><span class="shelf ${p.hue}">${p.cover.map(n => phone(p.id, n, 's')).join('')}</span><span class="text"><b>${p.name}</b><span>${nb(p.line)}</span>${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<span class="meta"><strong>${price(p.id)}</strong><small>${p.lessons}</small>${arrow}</span></span></button>`).join('')}
        <section class="sheet"><h2>Нет нужного предмета?</h2><p>Сделаем тренажёр под твои темы или по&nbsp;твоим заданиям, ${price('topic')}.</p><button type="button" class="b1 wide" data-go="order">Как заказать</button></section></div>`,
    item: ({ id }) => { const p = A.byId[id]; return `${band(p.name, nb(p.line))}<ul class="gallery ${p.hue}" aria-label="Снимки тренажёра">${p.shots.map((c, i) => `<li><button type="button" class="shot" data-zoom="${i}" aria-label="${c}. Увеличить снимок">${phone(id, i + 1, 'm')}<span>${c}</span></button></li>`).join('')}</ul>
      <div class="in page">${guest()}<section class="buy"><p class="cost"><strong>${price(id)}</strong><span>${p.lessons}</span></p><button type="button" class="b1 wide" data-ask="${id}">Хочу этот тренажёр</button></section>
        <section><h2>Что это</h2><p>${p.about}</p></section>
        ${p.origin ? `<section><h2>Как он появился</h2><p>${p.origin}</p></section>` : ''}
        <section><h2>Кому подойдёт</h2><p>${p.who}</p></section>
        <section><h2>Что внутри</h2><ul class="topics">${p.topics.map(([n, k]) => `<li><span>${n}</span><small>${lessons(k)}</small></li>`).join('')}</ul><p class="soft plus">${p.plus}</p></section>
        <section class="sheet"><h2>${(p.own || ['Нужны другие темы?'])[0]}</h2><p>${(p.own || ['', 'Сделаем такой же тренажёр под твою программу или по твоим билетам.'])[1]}</p><button type="button" class="b2 wide" data-go="order">Как заказать</button></section></div>`; },
    reviews: () => {
      const demo = !A.reviews.length, L = demo ? A.samples : A.reviews;
      const top = demo ? '<p class="note">Это примеры: так будут выглядеть отзывы. Настоящих пока нет, твой может стать первым.</p>' : L.length > 2 ? `<p class="avg"><strong>${(L.reduce((n, r) => n + r.mark, 0) / L.length).toFixed(1).replace('.', ',')}</strong><span>средняя оценка, ${count(L.length)}</span></p>` : '';
      return `${band('Отзывы', 'Здесь оценки ставят нам.')}<div class="in page"><section>${top}<ul class="revs">${L.map(r => `<li><div class="who"><span class="ava ${r.hue}" aria-hidden="true">${esc(r.who[0])}</span><div><b>${esc(r.who)}</b><small>${esc(r.what)}</small></div>${pen(r.mark)}</div><p>${nb(esc(r.text))}</p>${demo ? '<span class="tag">Пример</span>' : ''}</li>`).join('')}</ul></section><section class="sheet"><h2>Поставь нам оценку</h2>${tell}</section></div>`;
    },
    order: () => `${band('Тренажёр на заказ', 'Под твои темы или по конкретным заданиям. Предмет может быть любым.')}<div class="in page">${guest()}<section><h2>Что тебе уже известно?</h2><div class="ways">${A.ways.map(w => `<div class="opt" id="${w.id}"><h3>${w.have}</h3><p>${w.send}</p><button type="button" class="b1 wide" data-ask="${w.id}">${w.button}</button>${w.id === 'tasks' ? `<button type="button" class="more" data-open="${A.sample.id}">Пример: вышмат по&nbsp;зачёту ${arrow}</button>` : ''}</div>`).join('')}</div></section>
        <section><h2>Как это происходит</h2><ol class="steps">${A.steps.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ol></section>
        <section><h2>Сколько это стоит</h2><ul class="topics rates">${A.rates.map(([n, k]) => `<li><span>${n}</span><b>${price(k)}</b></li>`).join('')}</ul><p class="soft plus">Цены примерные: точная зависит от объёма и&nbsp;срока.</p></section>${invite()}</div>`,
    friends: () => `${band('Приведи друга', `Партнёрская программа: ${reward} за\u00a0каждого друга, который оплатит любой тренажёр.`)}<div class="in page">
        <section class="sheet"><h2>Твоя ссылка</h2>${F.mine() ? `<p class="link">${F.link().replace('https://', '')}</p><button type="button" class="b1 wide" data-send>Отправить другу</button><button type="button" class="b2 wide" data-copy>Скопировать ссылку</button><p class="soft code">Если друг пришёл без ссылки, пусть назовёт в&nbsp;чате твой код: <b>${F.mine().toUpperCase()}</b></p>` : '<p>Личная ссылка появится, когда откроешь приложение в&nbsp;Telegram.</p><button type="button" class="b1 wide" data-totg>Открыть в Telegram</button>'}</section>
        <section><h2>Как это работает</h2><ol class="steps">${A.invite.steps(reward).map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ol></section>
        <section><h2>Друг оплатил?</h2><p>Напиши нам. Проверим по&nbsp;твоему коду и&nbsp;переведём деньги.</p><button type="button" class="b2 wide spend" data-ask="claim">Забрать&nbsp;${reward}</button></section>
        <section><h2>Коротко о правилах</h2><ul class="ticks">${A.invite.rules.map(x => `<li>${x}</li>`).join('')}</ul></section></div>`,
  };
  const TABS = [['about', 'О нас', '<path d="M12 3.5c5 0 9 3.6 9 8s-4 8-9 8c-1.2 0-2.3-.2-3.3-.6L4 20.5l1.300-3.600C3.900 15.500 3 13.600 3 11.500c0-4.400 4-8 9-8z"/><path d="M14.500 8.500H10v6h4.500M10 11.500h3.500"/>'], ['catalog', 'Каталог', '<rect x="4" y="3.500" width="7" height="17" rx="1.500"/><rect x="13" y="3.500" width="7" height="17" rx="1.500"/><path d="M6.500 17.500h2M15.500 17.500h2"/>'], ['reviews', 'Отзывы', '<path d="M12 3.800l2.550 5.200 5.700.830-4.130 4.030.980 5.680L12 16.860l-5.100 2.680.980-5.680L3.750 9.830l5.700-.830z"/>'], ['order', 'Заказать', '<path d="M4 20l1-4.500L16.500 4 20 7.500 8.500 19 4 20zM14 6.500L17.500 10"/>']];
  const draw = y => {
    const c = cur(), tab = c.v === 'item' ? 'catalog' : c.v === 'friends' ? stack[0].v : c.v; document.body.dataset.v = c.v; main.innerHTML = V[c.v](c);
    nav.innerHTML = TABS.map(([id, t, d]) => `<button type="button" data-go="${id}"${id === tab ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</button>`).join('');
    T.back(stack.length > 1 ? back : null); scrollTo(0, y || 0);
  };
  const back = () => { if (zoom) return shut(); if (stack.length > 1) stack.pop(); draw(cur().y); };
  const go = (v, to) => { stack = [{ v }]; draw(); const el = to && document.getElementById(to); if (el) el.scrollIntoView(); }, open = id => { cur().y = scrollY; stack = [cur(), { v: 'item', id }]; draw(); };

  /* Снимок во весь экран: листается пальцем, закрывается крестиком, «Назад» или Esc */
  const look = i => {
    const p = A.byId[cur().id], from = document.activeElement, box = document.createElement('div'); box.className = 'zoom'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Снимки: ' + p.name);
    box.innerHTML = `<button type="button" class="x" data-shut aria-label="Закрыть"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="reel" tabindex="0">${p.shots.map((c, k) => `<figure><figcaption>${c}<small>${k + 1} из ${p.shots.length}</small></figcaption><img src="${A.img(p.id, k + 1, 'l')}" width="390" height="790" alt="${c}"${Math.abs(k - i) < 2 ? '' : ' loading="lazy"'}></figure>`).join('')}</div>`;
    document.body.append(box); document.body.classList.add('held'); main.inert = nav.inert = true; const reel = box.querySelector('.reel'); reel.scrollLeft = i * reel.clientWidth; box.querySelector('.x').focus({ preventScroll: true }); zoom = { box, from, reel }; T.back(back);
  };
  const shut = () => { const { box, from } = zoom; zoom = null; box.remove(); document.body.classList.remove('held'); main.inert = nav.inert = false; if (from && from.isConnected) from.focus({ preventScroll: true }); T.back(stack.length > 1 ? back : null); };
  addEventListener('keydown', e => { if (!zoom) return; if (e.key === 'Escape') shut(); else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); zoom.reel.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * zoom.reel.clientWidth, behavior: 'smooth' }); } });

  let timer; const say = text => { let t = document.querySelector('.toast'); if (!t) { t = document.createElement('p'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = text; t.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => t.classList.remove('on'), 3200); };
  const ask = k => { if (!A.contact) return say('Чат для заказов скоро откроется'); T.open(`https://t.me/${A.contact}?text=${encodeURIComponent((order[k] || want(A.byId[k])) + (k === 'review' ? '' : F.tail()))}`); };
  const copy = async t => { try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); if (!ok) return say('Не скопировалось. Выдели ссылку и скопируй сам'); } say('Ссылка скопирована'); };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; moved = true; const d = b.dataset; T.buzz();
    if (d.go) go(d.go, d.to); else if (d.open) open(d.open); else if (d.zoom) look(+d.zoom); else if (d.ask) ask(d.ask); else if ('invite' in d) { cur().y = scrollY; stack = [cur(), { v: 'friends' }]; draw(); } else if ('send' in d) T.open(`https://t.me/share/url?url=${encodeURIComponent(F.link())}&text=${encodeURIComponent(A.invite.text)}`); else if ('copy' in d) copy(F.link()); else if ('totg' in d) T.open('https://t.me/trenstudybot?startapp=invite'); else if ('shut' in d) shut(); else if ('back' in d) back();
  });
  /* Ссылка вида t.me/бот?startapp=micro открывает сразу нужный экран */
  const jump = () => { let p = T.start().toLowerCase().replace(/^demo-/, ''); p = p.replace(/^(invite|gift)-primer$/, 'invite'); const q = F.take(p); if (q !== null) p = q; if (p === 'invite' && F.on) stack = [{ v: 'about' }, { v: 'friends' }]; if (A.byId[p]) stack = [{ v: 'catalog' }, { v: 'item', id: p }]; else if (/^(catalog|list|try)$/.test(p)) stack = [{ v: 'catalog' }]; else if (/^(order|talk)$/.test(p)) stack = [{ v: 'order' }]; else if (/^(reviews|primer)$/.test(p)) stack = [{ v: 'reviews' }]; };
  jump(); draw(); if (!/tgWebApp/.test(location.hash)) F.sync(() => draw(scrollY));
  T.ready(() => { if (zoom) T.back(back); else if (moved || scrollY > 8) draw(scrollY); else { jump(); draw(); } T.paint(); F.sync(() => draw(scrollY)); });
  /* Свежая версия: телефон может показать сохранённую страницу, поэтому при запуске сверяемся с сайтом и, если вышла новая, один раз перезагружаемся. Того, кто уже что-то нажал, не дёргаем */
  const now = (document.currentScript.src.match(/\?v=(\w{8})/) || [])[1];
  if (now) fetch('v.txt?' + Date.now(), { cache: 'no-store' }).then(r => (r.ok ? r.text() : '')).then(t => { const v = t.trim(), u = new URL(location.href); if (!/^\w{8}$/.test(v) || v === now || u.searchParams.get('u') === v || moved) return; u.searchParams.set('u', v); location.replace(u.href); }).catch(() => 0);
})(window.APP);
