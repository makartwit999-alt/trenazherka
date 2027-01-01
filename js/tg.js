/* Связь с Telegram. Приложение работает и без неё: в обычном браузере просто нет кнопки «Назад» в шапке и вибрации */
(A => {
  'use strict';
  const KEY = 'trenazherka-app', url = new URLSearchParams(location.search); let W = null, back = null; const later = [];
  const safe = f => { try { return f(); } catch (e) { return undefined; } }, can = v => !!W && safe(() => W.isVersionAtLeast(v));
  const T = A.tg = {
    in: () => !!W, name: () => (W && safe(() => W.initDataUnsafe.user.first_name)) || '', start: () => (W && safe(() => W.initDataUnsafe.start_param)) || url.get('tgWebAppStartParam') || url.get('p') || '',
    ready(f) { if (W) f(); else later.push(f); },
    /* Вибрация: tap — выбор, success и error — ответ */
    buzz(k) { if (can('6.1')) safe(() => (k === 'tap' ? W.HapticFeedback.selectionChanged() : W.HapticFeedback.notificationOccurred(k))); },
    back(f) { back = f; if (can('6.1')) safe(() => (f ? W.BackButton.show() : W.BackButton.hide())); },
    open(link) { if (W && /^https:\/\/t\.me\//.test(link)) { if (safe(() => { W.openTelegramLink(link); return 1; })) return; } window.open(link, '_blank', 'noopener'); },
    paint() { const s = getComputedStyle(document.documentElement), c = n => s.getPropertyValue(n).trim(); if (can('6.9')) safe(() => W.setHeaderColor(c('--field'))); if (can('6.1')) safe(() => W.setBackgroundColor(c('--bg'))); if (can('7.10')) safe(() => W.setBottomBarColor(c('--bg'))); },
    /* Зачётка хранится на устройстве и в облаке Telegram: видна и на телефоне, и на компьютере */
    load() { return safe(() => JSON.parse(localStorage.getItem(KEY))) || {}; },
    save(o) { const s = JSON.stringify(o); safe(() => localStorage.setItem(KEY, s)); if (can('6.9')) safe(() => W.CloudStorage.setItem('progress', s)); },
    cloud(f) { if (can('6.9')) safe(() => W.CloudStorage.getItem('progress', (e, v) => { const o = !e && v && safe(() => JSON.parse(v)); if (o) f(o); })); },
  };
  T.connect = () => {
    const w = window.Telegram && window.Telegram.WebApp; if (!w || W || !w.platform || w.platform === 'unknown') return; W = w;
    const theme = () => { document.documentElement.dataset.theme = W.colorScheme === 'dark' ? 'dark' : 'light'; T.paint(); };
    document.documentElement.dataset.tg = ''; theme(); safe(() => W.onEvent('themeChanged', theme)); safe(() => W.BackButton.onClick(() => back && back()));
    safe(() => W.expand()); safe(() => W.ready()); later.splice(0).forEach(f => f());
  };
})(window.APP);
