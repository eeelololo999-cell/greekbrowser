(() => {
  'use strict';

  const RELEASES = {
    win: {
      file: 'GREEk-Setup-1.1.0.exe',
      href: 'https://github.com/eeelololo999-cell/greekbrowser/releases/download/v1.1.0/GREEk-Setup-1.1.0.exe',
      kind: 'Установщик',
      label: 'Скачать для Windows',
      size: '97,5 МБ',
      platform: 'Windows 10/11 x64',
      sha: '7f183cb5aacf4033ffb40abe1768c83c7851b2b800b60c4ec7d702bf8ad3fe06',
      alt: [
        { label: 'Портативная версия', file: 'GREEk-1.1.0-portable.exe', size: '89,7 МБ', href: 'https://github.com/eeelololo999-cell/greekbrowser/releases/download/v1.1.0/GREEk-1.1.0-portable.exe' },
        { label: 'APK для Android', file: 'GREEk-1.1.0.apk', size: '76 КБ', href: 'https://github.com/eeelololo999-cell/greekbrowser/releases/download/v1.1.0/GREEk-1.1.0.apk' }
      ]
    },
    android: {
      file: 'GREEk-1.1.0.apk',
      href: 'https://github.com/eeelololo999-cell/greekbrowser/releases/download/v1.1.0/GREEk-1.1.0.apk',
      kind: 'APK-файл',
      label: 'Скачать APK для Android',
      size: '76 КБ',
      platform: 'Android 7.0+',
      sha: 'f9be55bf5f9bf2efe54a777afc58178859feeb57174283512e5f46852e3a535b',
      alt: [
        { label: 'Установщик для Windows', file: 'GREEk-Setup-1.1.0.exe', size: '97,5 МБ', href: 'https://github.com/eeelololo999-cell/greekbrowser/releases/download/v1.1.0/GREEk-Setup-1.1.0.exe' },
        { label: 'Портативная версия', file: 'GREEk-1.1.0-portable.exe', size: '89,7 МБ', href: 'https://github.com/eeelololo999-cell/greekbrowser/releases/download/v1.1.0/GREEk-1.1.0-portable.exe' }
      ]
    }
  };

  const SHOTS = [
    {
      src: 'assets/screens/gx-start.png',
      thumb: 'assets/thumbs/gx-start.jpg',
      bar: 'GREEk — старт, GX-режим',
      title: 'Старт в GX-режиме',
      desc: 'Боковая панель, неоновая оболочка, игровой уголок GX Corner и живые показатели RAM, CPU и FPS — всё на стартовой странице.',
      alt: 'Стартовая страница GREEk в GX-режиме: боковая панель, GX Corner и виджеты RAM, CPU и FPS.'
    },
    {
      src: 'assets/screens/start.png',
      thumb: 'assets/thumbs/start.jpg',
      bar: 'GREEk — старт, обычный режим',
      title: 'Обычная стартовая',
      desc: 'Та же стартовая без GX-обвязки: часы, поиск, быстрые ярлыки и кнопки смены обоев и темы.',
      alt: 'Обычная стартовая страница GREEk: часы, поисковая строка, ярлыки сайтов и кнопки настроек.'
    },
    {
      src: 'assets/screens/themes.png',
      thumb: 'assets/thumbs/themes.jpg',
      bar: 'GREEk — настройки, темы',
      title: '20 встроенных тем',
      desc: 'От GREEk Neon и GX Red до светлых Frost Light и Paper Light. Тема применяется мгновенно и меняет палитру всего интерфейса.',
      alt: 'Окно настроек GREEk с сеткой из 20 карточек тем: неоновые, тёмные и светлые.'
    },
    {
      src: 'assets/screens/cyberpunk.png',
      thumb: 'assets/thumbs/cyberpunk.jpg',
      bar: 'GREEk — тема Cyberpunk',
      title: 'Тема Cyberpunk',
      desc: 'Один из 20 пресетов: жёлтый акцент, розовый второй цвет и тёмно-фиолетовый фон — вплоть до кнопок, переключателей и карточек.',
      alt: 'Настройки GREEk в теме Cyberpunk: тёмно-фиолетовый фон, жёлтые акценты и розовые переключатели.'
    },
    {
      src: 'assets/screens/gx-settings.png',
      thumb: 'assets/thumbs/gx-settings.jpg',
      bar: 'GREEk — настройки GX-режима',
      title: 'Настройки GX-режима',
      desc: 'GX-режим, турбо-режим, спящие вкладки и реальные показатели памяти, CPU и FPS интерфейса — всё на одном экране.',
      alt: 'Раздел GX-режима в настройках GREEk: переключатели режимов и карточки с показателями RAM, CPU, FPS и памяти приложения.'
    },
    {
      src: 'assets/screens/passwords.png',
      thumb: 'assets/thumbs/passwords.jpg',
      bar: 'GREEk — настройки, пароли',
      title: 'Автосохранение паролей',
      desc: 'GREEk сам запоминает логины и пароли при входе на сайты и подставляет их при следующем визите. Пароли зашифрованы средствами системы и хранятся только на вашем компьютере.',
      alt: 'Раздел паролей в настройках GREEk: переключатели автосохранения и автозаполнения, список сохранённых паролей и кнопка удаления.'
    },
    {
      src: 'assets/screens/wallpaper.png',
      thumb: 'assets/thumbs/wallpaper.jpg',
      bar: 'GREEk — настройки, обои',
      title: 'Свои фото как обои',
      desc: 'Загрузите изображение, подберите размытие и затемнение — обои появятся на стартовой странице и, по желанию, на панелях браузера.',
      alt: 'Раздел обоев в настройках GREEk: превью загруженного изображения, ползунки размытия и затемнения, кнопка загрузки фото.'
    }
  ];

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  let toastTimer = null;
  function toast(text) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* ---------- Platform switch and download console ---------- */

  const osButtons = $$('.os-btn');
  const consoleEl = $('#dl-console');

  function makeAltLink(item) {
    const a = document.createElement('a');
    a.className = 'alt-link';
    a.href = item.href;
    a.download = item.file;
    const label = document.createElement('span');
    label.textContent = item.label;
    const meta = document.createElement('span');
    meta.className = 'alt-meta mono';
    meta.textContent = item.file + ' · ' + item.size;
    a.append(label, meta);
    return a;
  }

  function setOS(os) {
    const data = RELEASES[os] || RELEASES.win;
    osButtons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.os === os ? 'true' : 'false'));
    consoleEl.dataset.os = os;

    $('#dl-file').textContent = data.file;
    $('#dl-kind').textContent = data.kind;
    const primary = $('#dl-primary');
    primary.href = data.href;
    primary.download = data.file;
    $('#dl-primary-label').textContent = data.label;
    $('#dl-size').textContent = data.size;
    $('#dl-platform').textContent = data.platform;

    const sha = $('#dl-sha');
    sha.textContent = data.sha;
    sha.title = data.sha;

    const copyBtn = $('#dl-copy');
    copyBtn.dataset.copy = data.sha;
    copyBtn.setAttribute('aria-label', 'Скопировать SHA-256 файла ' + data.file);
    resetCopyButton(copyBtn);

    const alt = $('#dl-alt');
    alt.textContent = '';
    data.alt.forEach((item) => alt.appendChild(makeAltLink(item)));
  }

  osButtons.forEach((btn) => {
    btn.addEventListener('click', () => setOS(btn.dataset.os));
  });

  /* ---------- Copy buttons ---------- */

  const copyTimers = new WeakMap();

  function setCopyLabel(btn, text) {
    const span = btn.querySelector('span');
    if (span) span.textContent = text;
    else btn.textContent = text;
  }

  function resetCopyButton(btn) {
    if (!btn) return;
    clearTimeout(copyTimers.get(btn));
    btn.classList.remove('is-copied');
    setCopyLabel(btn, 'Копировать');
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) { /* fall through to the legacy path */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function selectNodeText(node) {
    try {
      const range = document.createRange();
      range.selectNodeContents(node);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (err) { /* ignore */ }
  }

  document.addEventListener('click', async (ev) => {
    const btn = ev.target.closest('.copy-btn[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy') || '';
    const ok = await copyText(text);
    clearTimeout(copyTimers.get(btn));
    if (ok) {
      btn.classList.add('is-copied');
      setCopyLabel(btn, 'Скопировано');
      toast('SHA-256 скопирован в буфер обмена');
      copyTimers.set(btn, setTimeout(() => resetCopyButton(btn), 1800));
    } else {
      const holder = btn.closest('.sha-row, .hash-row');
      const code = holder ? holder.querySelector('code') : null;
      if (code) selectNodeText(code);
      btn.classList.remove('is-copied');
      setCopyLabel(btn, 'Выделено — Ctrl+C');
      toast('Не удалось скопировать автоматически — сумма выделена, нажмите Ctrl+C');
      copyTimers.set(btn, setTimeout(() => resetCopyButton(btn), 3200));
    }
  });

  /* ---------- Screenshot gallery ---------- */

  const thumbsBox = $('#thumbs');
  const mainImg = $('#gallery-main');
  let currentShot = 0;

  function shotCount(i) {
    return String(i + 1).padStart(2, '0') + ' / ' + String(SHOTS.length).padStart(2, '0');
  }

  function showShot(index) {
    const i = ((index % SHOTS.length) + SHOTS.length) % SHOTS.length;
    currentShot = i;
    const shot = SHOTS[i];
    mainImg.src = shot.src;
    mainImg.alt = shot.alt;
    $('#gallery-bar').textContent = shot.bar;
    $('#gallery-count').textContent = shotCount(i);
    $('#gallery-title').textContent = shot.title;
    $('#gallery-desc').textContent = shot.desc;
    $$('.thumb', thumbsBox).forEach((t, idx) => t.setAttribute('aria-pressed', idx === i ? 'true' : 'false'));
    SHOTS.forEach((s, idx) => {
      if (Math.abs(idx - i) === 1) {
        const pre = new Image();
        pre.src = s.src;
      }
    });
  }

  function buildThumbs() {
    if (!thumbsBox) return;
    thumbsBox.textContent = '';
    SHOTS.forEach((shot, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'thumb';
      btn.dataset.shot = String(i);
      btn.setAttribute('aria-pressed', i === currentShot ? 'true' : 'false');
      btn.setAttribute('aria-label', 'Показать скриншот: ' + shot.title);
      const img = document.createElement('img');
      img.src = shot.thumb;
      img.alt = '';
      img.width = 480;
      img.height = 300;
      btn.appendChild(img);
      btn.addEventListener('click', () => showShot(i));
      thumbsBox.appendChild(btn);
    });
    $('#gallery-count').textContent = shotCount(currentShot);
    $('#gallery-count').setAttribute('aria-label', 'Скриншот ' + (currentShot + 1) + ' из ' + SHOTS.length);
  }

  /* ---------- Install tabs ---------- */

  const itabs = $$('.itab');
  function selectInstallTab(tab, focus) {
    itabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  }

  itabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectInstallTab(tab));
    tab.addEventListener('keydown', (ev) => {
      let next = null;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = itabs[(idx + 1) % itabs.length];
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = itabs[(idx - 1 + itabs.length) % itabs.length];
      else if (ev.key === 'Home') next = itabs[0];
      else if (ev.key === 'End') next = itabs[itabs.length - 1];
      if (next) {
        ev.preventDefault();
        selectInstallTab(next, true);
      }
    });
  });

  /* ---------- FAQ accordion ---------- */

  $$('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) panel.hidden = expanded;
    });
  });

  /* ---------- Mobile navigation ---------- */

  const burger = $('#burger');
  const nav = $('#main-nav');

  function setNav(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (ev) => {
    if (ev.target.closest('a')) setNav(false);
  });
  document.addEventListener('click', (ev) => {
    if (nav.classList.contains('is-open') && !ev.target.closest('#main-nav') && !ev.target.closest('#burger')) setNav(false);
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && nav.classList.contains('is-open')) {
      setNav(false);
      burger.focus();
    }
  });

  /* ---------- Init ---------- */

  buildThumbs();
  showShot(0);
  const ua = navigator.userAgent || '';
  setOS(/Android/i.test(ua) ? 'android' : 'win');
})();
