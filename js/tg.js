/* Связь с Telegram. Без неё приложение тоже работает: в обычном браузере просто нет кнопки «Назад» в шапке и вибрации */
(A => {
  'use strict';
  const url = new URLSearchParams(location.search); let W = null, back = null; const later = [];
  const safe = f => { try { return f(); } catch (e) { return undefined; } }, can = v => !!W && safe(() => W.isVersionAtLeast(v));
  const T = A.tg = {
    in: () => !!W, start: () => (W && safe(() => W.initDataUnsafe.start_param)) || url.get('tgWebAppStartParam') || url.get('p') || '',
    user: () => (W && safe(() => W.initDataUnsafe.user)) || {},
    /* Память на устройстве и, если Telegram умеет, в его облаке: переживёт смену телефона */
    kept: k => safe(() => localStorage.getItem('tr-' + k)) || '', keep(k, v) { safe(() => localStorage.setItem('tr-' + k, v)); },
    cloud: { get(k, done) { if (!can('6.9') || !safe(() => { W.CloudStorage.getItem(k, (e, x) => done(e ? null : x || '')); return 1; })) done(null); }, set(k, v) { if (can('6.9')) safe(() => W.CloudStorage.setItem(k, v)); } },
    ready(f) { if (W) f(); else later.push(f); },
    buzz() { if (can('6.1')) safe(() => W.HapticFeedback.selectionChanged()); },
    back(f) { back = f; if (can('6.1')) safe(() => (f ? W.BackButton.show() : W.BackButton.hide())); },
    open(link) { if (W && safe(() => { W.openTelegramLink(link); return 1; })) return; window.open(link, '_blank', 'noopener'); },
    paint() { const s = getComputedStyle(document.documentElement), c = n => s.getPropertyValue(n).trim(); if (can('6.9')) safe(() => W.setHeaderColor(c('--field'))); if (can('6.1')) safe(() => W.setBackgroundColor(c('--bg'))); if (can('7.10')) safe(() => W.setBottomBarColor(c('--bg'))); },
  };
  T.connect = () => {
    const w = window.Telegram && window.Telegram.WebApp; if (!w || W || !w.platform || w.platform === 'unknown') return; W = w;
    const theme = () => { document.documentElement.dataset.theme = W.colorScheme === 'dark' ? 'dark' : 'light'; T.paint(); };
    document.documentElement.dataset.tg = ''; theme(); safe(() => W.onEvent('themeChanged', theme)); safe(() => W.BackButton.onClick(() => back && back()));
    safe(() => W.expand()); safe(() => W.ready()); later.splice(0).forEach(f => f());
  };
})(window.APP);
