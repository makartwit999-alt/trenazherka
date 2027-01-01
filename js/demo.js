/* Пробные задания: три шага на предмет, каждый ответ проверяется и объясняется */
(A => {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), en = s => `<span class="en" lang="en">${esc(s)}</span>`;
  const au = typeof Audio === 'function' ? new Audio() : null; const play = n => { if (!au) return; au.src = `audio/${n}.mp3`; const p = au.play(); if (p) p.catch(() => {}); };
  const SND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const matrix = hl => `<div class="mx" role="img" aria-label="Матрица: первая строка 3 и 1, вторая строка 2 и 4">${[3, 1, 2, 4].map((n, i) => `<span class="${hl.includes(i) ? 'hl' : ''}">${n}</span>`).join('')}</div>`;
  /* График рынка пирожков: что уже посчитано, то и видно */
  const graph = done => {
    const X = q => 34 + q * 2, Y = p => 176 - p * 2.6, dot = (q, p, c) => `<circle cx="${X(q)}" cy="${Y(p)}" r="6.5" class="${c}"/>`;
    return `<svg class="gr" viewBox="0 0 300 204" role="img" aria-label="График: спрос падает, предложение растёт"><path class="ax" d="M34 14V176H290"/><text x="12" y="22">P</text><text x="282" y="196">Q</text>
      <path class="dem" d="M${X(0)} ${Y(60)}L${X(120)} ${Y(0)}"/><path class="sup" d="M${X(0)} ${Y(15)}L${X(120)} ${Y(45)}"/><text class="td" x="74" y="35">спрос</text><text class="ts" x="178" y="52">предложение</text>
      <path class="pr" d="M34 ${Y(20)}H290"/><text x="8" y="${Y(20) + 5}">20</text>${done > 2 ? `<path class="gap" d="M${X(20)} ${Y(20)}H${X(80)}"/>` : ''}${done > 0 ? dot(80, 20, 'pd') + `<text x="${X(80) - 8}" y="${Y(20) + 24}">80</text>` : ''}${done > 1 ? dot(20, 20, 'ps') + `<text x="${X(20) - 8}" y="${Y(20) + 24}">20</text>` : ''}${done > 2 ? dot(60, 30, 'pe') + `<text x="${X(60) - 12}" y="${Y(30) - 14}">60 шт.</text>` : ''}</svg>`;
  };
  const PRAISE = ['Верно!', 'Так и есть!', 'Отлично!'];

  A.demo = {
    open(box, id, { done, title }) {
      const D = A.demos[id], n = D.steps.length; let i = 0, tries = 0, val = '', ok = false, again = false;
      const pic = () => (id === 'math' ? matrix(D.steps[i].hl) : id === 'micro' ? graph(i + (ok ? 1 : 0)) : '');
      const $ = s => box.querySelector(s);
      const draw = () => {
        const s = D.steps[i]; ok = false; again = false; tries = 0; val = '';
        box.innerHTML = `<div class="bar" role="img" aria-label="Задание ${i + 1} из ${n}">${D.steps.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'now' : ''}"></i>`).join('')}<span>${i + 1} из ${n}</span></div>
          ${i ? '' : `<p class="soft">${esc(D.intro)}</p>`}<div class="sheet" data-pic ${pic() ? '' : 'hidden'}>${pic()}</div><h2 class="q">${esc(s.q)}</h2>
          ${s.snd && !s.late && s.kind === 'pick' ? `<p class="hear"><button type="button" class="play" data-play="${s.snd}" aria-label="Послушать">${SND}</button><button type="button" class="link" data-text>Не могу слушать</button></p>` : ''}
          <div data-in></div>${s.kind === 'num' ? '' : '<div class="fb" data-fb role="status"></div>'}`;
        input(s); if (s.snd && !s.late && s.kind === 'pick') play(s.snd);
      };
      const input = s => {
        const el = $('[data-in]');
        if (s.kind === 'num') el.innerHTML = `<p class="expr"><span>${esc(s.expr)}</span><output data-val>&nbsp;</output></p><div class="fb" data-fb role="status"></div><div class="keys">${['1', '2', '3', '4', '5', '⌫', '6', '7', '8', '9', '0', '−'].map(k => `<button type="button" data-key="${k}"${k === '⌫' ? ' aria-label="Стереть"' : k === '−' ? ' aria-label="Минус"' : ''}>${k}</button>`).join('')}</div><button type="button" class="b1 wide" data-check disabled>Проверить</button>`;
        else if (s.kind === 'pick') el.innerHTML = `<div class="opts">${s.o.map((o, k) => `<button type="button" data-o="${k}">${s.en ? en(o) : esc(o)}</button>`).join('')}</div>`;
        else { el.dataset.used = '[]'; el.innerHTML = `<p class="line" data-line></p><div class="tiles">${s.o.map((o, k) => `<button type="button" data-t="${k}">${en(o)}</button>`).join('')}</div><button type="button" class="b1 wide" data-check disabled>Проверить</button>`; }
      };
      const say = (good, text, more = '') => { const f = $('[data-fb]'); f.className = `fb ${good ? 'ok' : 'no'}`; f.innerHTML = `<p class="pen">${good ? PRAISE[i % 3] : 'Почти!'}</p><p>${text}</p>${more}`; A.yo.react(good); A.tg.buzz(good ? 'success' : 'error'); f.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
      const right = s => {
        ok = true; $('[data-pic]').innerHTML = pic(); box.querySelectorAll('[data-in] button').forEach(b => { b.disabled = true; }); const keys = $('.keys'), chk = $('[data-check]'); if (keys) keys.remove(); if (chk) chk.remove();
        if (s.snd && s.kind !== 'pick' || s.late) play(s.snd);
        say(true, id === 'english' ? en(s.yes) : esc(s.yes), `${i === n - 1 ? `<p class="end">${esc(D.end)}</p>` : ''}<button type="button" class="b1 wide" data-next>${i === n - 1 ? 'Получить зачёт' : 'Дальше'}</button>`);
      };
      const wrong = (text, s) => { tries++; again = true; // следующая цифра начнёт ответ заново
        say(false, esc(text), tries > 1 && s.kind === 'num' ? '<button type="button" class="link" data-show>Показать ответ</button>' : ''); };
      const used = () => JSON.parse($('[data-in]').dataset.used), lay = L => { const s = D.steps[i]; $('[data-in]').dataset.used = JSON.stringify(L); $('[data-line]').innerHTML = L.map(k => `<button type="button" data-u="${k}">${en(s.o[k])}</button>`).join(''); box.querySelectorAll('[data-t]').forEach(b => { b.classList.toggle('gone', L.includes(+b.dataset.t)); b.disabled = L.includes(+b.dataset.t); }); $('[data-check]').disabled = L.length < s.a.length; $('[data-fb]').className = 'fb'; $('[data-fb]').innerHTML = ''; };
      box.onclick = e => {
        const b = e.target.closest('button'); if (!b || b.disabled) return; const s = D.steps[i], d = b.dataset;
        if (d.play) play(d.play); else if ('text' in d) { b.outerHTML = en(s.say); }
        else if (d.key) {
          A.tg.buzz('tap'); if (again && d.key !== '⌫') val = ''; again = false; if (d.key === '⌫') val = val.slice(0, -1); else if (d.key === '−') val = val.startsWith('−') ? val.slice(1) : `−${val}`; else if (val.replace('−', '').length < 4) val += d.key;
          $('[data-val]').innerHTML = val || '&nbsp;'; $('[data-check]').disabled = !/\d/.test(val); $('[data-fb]').className = 'fb'; $('[data-fb]').innerHTML = '';
        } else if (d.t) { A.tg.buzz('tap'); lay([...used(), +d.t]); } else if (d.u) { A.tg.buzz('tap'); lay(used().filter(k => k !== +d.u)); }
        else if ('check' in d) {
          if (s.kind === 'num') { const v = +val.replace('−', '-'); if (v === s.a) right(s); else wrong(s.miss[v] || s.hint, s); }
          else { const w = used().map(k => s.o[k]); if (w.join(' ') === s.a.join(' ')) right(s); else wrong(s.why[w.find(x => !s.a.includes(x))] || (w.some(x => !s.a.includes(x)) ? 'Одно слово тут лишнее.' : s.why.order), s); }
        } else if (d.o) { if (+d.o === s.a) { b.classList.add('right'); right(s); } else { b.classList.add('wrong'); b.disabled = true; wrong(s.why[+d.o], s); } }
        else if ('show' in d) { val = String(s.a); $('[data-val]').textContent = val; right(s); }
        else if ('next' in d) { if (i < n - 1) { i++; draw(); title(); } else done(); }
      };
      draw();
    },
  };
})(window.APP);
