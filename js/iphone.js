/* Рамка айфона с островком: один рисунок на все снимки, резкий при любом размере. Экран внутри: 302×654 */
(A => {
  'use strict';
  const box = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}z`;
  const keys = [[2.4, 137, 18], [2.4, 178, 45], [2.4, 236, 45], [332.6, 206, 74]].map(([x, y, h]) => `<rect x="${x}" y="${y}" width="5" height="${h}" rx="1.800" fill="#b4b8c0" stroke="#7d828c" stroke-width=".7"/>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<svg class="vh" aria-hidden="true"><linearGradient id="rim" x1="0" x2="1"><stop offset="0" stop-color="#8f949d"/><stop offset=".007" stop-color="#fbfcfd"/><stop offset=".016" stop-color="#a7abb4"/><stop offset=".5" stop-color="#d9dce2"/><stop offset=".984" stop-color="#a7abb4"/><stop offset=".993" stop-color="#fbfcfd"/><stop offset="1" stop-color="#8f949d"/></linearGradient>
    <symbol id="iphone" viewBox="0 0 340 692">${keys}<path fill="url(#rim)" fill-rule="evenodd" d="${box(5, 5, 330, 682, 57)}${box(12, 12, 316, 668, 50)}"/><path fill="#050506" fill-rule="evenodd" d="${box(9.6, 9.6, 320.8, 672.8, 52.4)}${box(19, 19, 302, 654, 43)}"/>
    <rect x="125" y="27.500" width="90" height="26" rx="13" fill="#050506"/><circle cx="201.500" cy="40.500" r="5.200" fill="#0e1222"/><circle cx="201.500" cy="40.500" r="2.600" fill="#22356f"/><circle cx="200.300" cy="39.300" r=".9" fill="#9db4ff"/><rect x="117" y="661.500" width="106" height="4" rx="2" fill="#050506"/></symbol></svg>`);
  /* n — номер снимка, size: s — в карточке, m — в ленте, l — во весь экран. Метка версии та же, что у скрипта: новые снимки не путаются со старыми */
  const mark = (document.currentScript.src.match(/\?v=\w+/) || [''])[0];
  A.img = (id, n, size) => `img/${id}-${n}-${size}.webp${mark}`;
  A.phone = (id, n, size) => `<span class="phone"><img src="${A.img(id, n, size)}" width="390" height="844" alt=""${size === 's' ? '' : ' loading="lazy"'} decoding="async"><svg aria-hidden="true"><use href="#iphone"/></svg></span>`;
})(window.APP);
