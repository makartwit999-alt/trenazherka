/* «Приведи друга»: у каждого своя ссылка, код в ней — номер человека в Telegram, записанный короче. Сервер не нужен: код друга сам вписывается в сообщение с заказом */
(A => {
  'use strict';
  const F = A.friends, T = A.tg, KEY = 'friend', OK = /^[0-9a-z]{3,13}$/; let from = '';
  Object.assign(F, {
    mine: () => { const id = T.user().id; return Number.isSafeInteger(id) && id > 0 ? id.toString(36) : ''; },
    /* Кто привёл: первая ссылка, по которой человек пришёл. Своя собственная не считается */
    by: () => (F.on && from && from !== F.mine() ? from : ''),
    link: () => `https://t.me/trenstudybot?startapp=r-${F.mine()}`,
    /* Разбирает ссылку r-КОД или r-КОД-экран; возвращает экран или null, если это не ссылка друга */
    take(p) { const m = /^r-([0-9a-z]{3,13})(?:-([a-z]+))?$/.exec(p); if (!m) return null; if (F.on && !from) from = m[1]; return m[2] || ''; },
    /* Сверка с тем, что сохранено раньше: прежний код важнее нового. null от облака значит «не ответило», тогда ничего там не меняем */
    sync(done) {
      if (!F.on) return; const use = c => { if (c !== from) { from = c; done(); } }, here = T.kept(KEY), fresh = from && from !== F.mine() ? from : '';
      if (OK.test(here)) return use(here); if (fresh) T.keep(KEY, fresh);
      T.cloud.get(KEY, old => { if (OK.test(old || '')) { T.keep(KEY, old); use(old); } else if (old === '' && fresh) T.cloud.set(KEY, fresh); });
    },
    /* Строки в конце сообщения с заказом */
    tail: () => (F.on ? (F.by() ? `\nКод друга: ${F.by().toUpperCase()}` : '') + (F.mine() ? `\nМой код: ${F.mine().toUpperCase()}` : '') : ''),
  });
})(window.APP);
