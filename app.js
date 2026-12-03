const D = window.ATLAS_DATA, P = D.protocols, C = D.categories, E = D.relationships;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => encodeURIComponent(s);
const link = id => `#/protocol/${slug(id)}`;
const cat = id => C.find(x => x.id === id);
const proto = id => P.find(x => x.id === id);
const rel = id => E.filter(x => x.from === id || x.to === id).map(x => ({ id: x.from === id ? x.to : x.from, label: x.label }));
const el = $('#content');
let query = '', filter = 'all', graphFocus = 'HTTP', drag = null;
function card(p) { return `<a class="card" href="${link(p.id)}"><div class="card-top"><span class="chip">${esc(cat(p.category).name)}</span><span class="muted">↗</span></div><h3>${esc(p.id)}</h3><p>${esc(p.summary)}</p><div class="card-bottom">Подробнее ↗</div></a>`; }
function note() { return `<div class="source-note"><a href="#/about">О проекте и источниках ↗</a></div>`; }
function catalog() { let shown = P.filter(p => (filter === 'all' || p.category === filter) && (`${p.id} ${p.summary} ${cat(p.category).name}`).toLowerCase().includes(query.toLowerCase())); $('#result-count').textContent = `${shown.length} из ${P.length}`; $('#cards').innerHTML = shown.length ? shown.map(card).join('') : '<div class="empty">Ничего не найдено. Попробуйте другой запрос.</div>'; }
function home(category) {
    filter = category || 'all';
    query = '';
    el.innerHTML = `<section class="hero"><div class="eyebrow">DIGITAL INFRASTRUCTURE / 01</div><h1>Архитектура<br><span>невидимых связей.</span></h1><p class="lead">За каждым цифровым взаимодействием стоит система протоколов. Исследуйте её устройство, принципы работы и связи между технологиями.</p><div class="stats"><div class="stat"><strong>${P.length}</strong><small>тем и протоколов</small></div><div class="stat"><strong>${C.length}</strong><small>категорий</small></div><div class="stat"><strong>${E.length}</strong><small>связей</small></div></div></section><div class="section-head"><h2>Атлас протоколов</h2><span id="result-count"></span></div><input class="search" id="search" type="search" placeholder="⌕  Поиск: HTTP, TCP, DNS, безопасность..." aria-label="Поиск протокола"><div class="filters" id="filters">${[{ id: 'all', name: 'Все темы' }, ...C].map(c => `<button class="filter ${filter === c.id ? 'active' : ''}" data-cat="${c.id}">${esc(c.name)}</button>`).join('')}</div><div class="cards" id="cards"></div>${note()}`;
    $('#search').addEventListener('input', e => { query = e.target.value; catalog(); });
    $('#filters').addEventListener('click', e => {
        let b = e.target.closest('button');
        if (!b)
            return;
        filter = b.dataset.cat;
        document.querySelectorAll('.filter').forEach(x => x.classList.toggle('active', x === b));
        catalog();
    });
    catalog();
}
function knowledge(id) {
    const d = window.ATLAS_DETAILS[id];
    if (!d) return '';
    return `<section class="knowledge"><div class="panel"><div class="eyebrow">TECHNICAL REFERENCE</div><h2>${esc(d.name)}</h2><p>${esc(d.meta)}</p><h3>Механизм взаимодействия</h3><p>${esc(d.how)}</p><h3>Практический пример</h3><p>${esc(d.example)}</p></div><div class="panel"><h2>Ключевая терминология</h2><dl class="term-list">${Object.entries(d.terms).map(([k,v])=>`<dt><a href="#/glossary/${slug(k)}">${esc(k)} ↗</a></dt><dd>${esc(v)}</dd>`).join('')}</dl><a class="back" href="${esc(d.source)}" target="_blank" rel="noopener noreferrer">${esc(d.sourceLabel)} ↗</a></div></section>`;
}
function glossaryPage(initial='') {
    const entries = Object.entries(window.ATLAS_GLOSSARY).sort(([a],[b])=>a.localeCompare(b));
    el.innerHTML = `<div class="eyebrow">NETWORK VOCABULARY / 05</div><h1 class="page-title">Терминология</h1><p class="lead">${entries.length} сетевых понятий с объяснениями и ссылками на связанные темы.</p><input class="search" id="term-search" type="search" aria-label="Поиск термина" placeholder="Поиск термина или определения" value="${esc(initial)}"><div id="term-results" class="knowledge"></div>`;
    function render() { const q=$('#term-search').value.toLowerCase().trim(); const found=entries.filter(([k,v])=>`${k} ${v.definition} ${v.protocols.join(' ')}`.toLowerCase().includes(q)); $('#term-results').innerHTML=found.length?found.map(([k,v])=>`<article class="panel"><h2>${esc(k)}</h2><p>${esc(v.definition)}</p><div class="term-links">${v.protocols.map(id=>`<a class="chip" href="${link(id)}">${esc(id)} ↗</a>`).join('')}</div></article>`).join(''):'<p>Термины не найдены.</p>'; }
    $('#term-search').addEventListener('input',render); render();
}
function modelsPage() {
    el.innerHTML=`<div class="eyebrow">NETWORK ARCHITECTURE / 06</div><h1 class="page-title">Сетевые модели</h1><p class="lead">От сигналов до приложений: два способа описать архитектуру сети.</p><div class="scenario-grid">${window.ATLAS_MODELS.map(m=>`<section class="panel"><h2>${esc(m.name)}</h2><p>${esc(m.description)}</p>${m.layers.map(([n,d,ids])=>`<div class="model-layer"><h3>${esc(n)}</h3><p>${esc(d)}</p><div class="term-links">${ids.map(id=>`<a class="chip" href="${link(id)}">${esc(id)} ↗</a>`).join('')}</div></div>`).join('')}</section>`).join('')}</div><div class="panel knowledge"><h2>Инкапсуляция</h2><p>Например, HTTP-данные передаются через TCP, затем IP и Ethernet. Каждый уровень добавляет служебную информацию; получатель обрабатывает её в обратном порядке. HTTP/3 использует QUIC поверх UDP вместо TCP.</p><a class="back" href="https://www.rfc-editor.org/rfc/rfc1122.html">RFC 1122 ↗</a></div>`;
}
function detail(id) {
    let p = proto(id);
    if (!p) {
        el.innerHTML = '<h1>Протокол не найден</h1><a href="#/">← Каталог</a>';
        return;
    }
    let r = rel(id);
    el.innerHTML = `<a class="back" href="#/">← Вернуться в атлас</a><div class="eyebrow">${esc(cat(p.category).name)} / PROTOCOL</div><h1 class="page-title">${esc(p.id)}</h1><p class="lead">${esc(p.summary)}</p><div class="detail-grid"><div><div class="panel"><h2>Принцип работы</h2><p>${esc(p.how)}</p></div><div class="panel" style="margin-top:18px"><h2>Область применения</h2><p>${esc(p.use)}</p></div></div><div class="panel"><h2>Взаимосвязи <span class="muted">(${r.length})</span></h2><div class="rel-list">${r.length ? r.map(x => `<a class="rel-link" href="${link(x.id)}"><span><strong>${esc(x.id)}</strong><small>${esc(x.label)}</small></span><span>↗</span></a>`).join('') : '<p>Связи пока не добавлены.</p>'}</div></div></div>${knowledge(id)}<div class="section-head"><h2>Место в системе</h2></div><p class="lead">Исследуйте ближайшие связи протокола и его место в архитектуре сети.</p><a class="filter active" style="display:inline-block" href="#/graph/${slug(id)}">◎ Показать на карте →</a>${note()}`;
}
const scenarios = [{ name: 'Открытие HTTPS-сайта', description: 'Классический вариант HTTP/2 поверх TCP.', steps: [['DNS', 'Поиск IP-адреса домена'], ['IP', 'Маршрутизация пакетов к серверу'], ['TCP', 'Установка транспортного соединения'], ['TLS', 'Проверка сервера и шифрование'], ['HTTPS', 'Защищённый запрос и ответ']] }, { name: 'Открытие сайта через HTTP/3', description: 'Современный вариант на базе QUIC.', steps: [['DNS', 'Получение адреса сервера'], ['UDP', 'Передача датаграмм'], ['QUIC', 'Защищённое соединение и потоки'], ['HTTP', 'Обмен запросами HTTP/3']] }, { name: 'Отправка электронной почты', description: 'Путь сообщения от отправителя к получателю.', steps: [['DNS', 'Поиск почтового сервера по MX-записи'], ['TCP', 'Соединение с почтовым сервером'], ['TLS', 'Защита канала при поддержке'], ['SMTP', 'Передача сообщения'], ['IMAP', 'Чтение письма получателем']] }, { name: 'Защищённая передача файла', description: 'Загрузка файла по SFTP.', steps: [['IP', 'Маршрутизация до сервера'], ['TCP', 'Надёжная доставка'], ['SSH', 'Защищённая аутентификация'], ['SFTP', 'Передача файла']] }];
function scenarioPage() { el.innerHTML = `<div class="eyebrow">DIGITAL INTERACTIONS / 03</div><h1 class="page-title">Протоколы в действии</h1><p class="lead">От открытия веб-страницы до защищённой передачи данных. Проследите, как технологии работают вместе. Названия протоколов ведут к их описаниям.</p><div class="scenario-grid">${scenarios.map(s => `<div class="panel"><h2>${esc(s.name)}</h2><p>${esc(s.description)}</p><div style="margin-top:22px">${s.steps.map(([id, t]) => `<div class="step"><a href="${link(id)}">${esc(id)} ↗</a><p>${esc(t)}</p></div>`).join('')}</div></div>`).join('')}</div>${note()}`; }
function graphPage(focus) { graphFocus = proto(focus) ? focus : 'HTTP'; el.innerHTML = `<div class="eyebrow">NETWORK TOPOLOGY / 02</div><h1 class="page-title">Топология связей</h1><p class="lead">Исследуйте связи между технологиями. Выберите центральный протокол, нажмите на соседний узел для смены центра или перетащите узлы. Для чтения используйте кнопку «Открыть описание».</p><div class="graph-wrap"><div class="graph-tools"><label class="muted" for="focus">Центральный узел</label><select id="focus">${P.map(p => `<option ${p.id === graphFocus ? 'selected' : ''} value="${esc(p.id)}">${esc(p.id)}</option>`).join('')}</select><button id="open-node">Открыть описание ↗</button></div><svg id="graph" class="graph" role="img" aria-label="Интерактивная карта связей"></svg><div class="graph-help" id="graph-help"></div></div>${note()}`; $('#focus').addEventListener('change', e => setFocus(e.target.value)); $('#open-node').addEventListener('click', () => location.hash = link(graphFocus)); drawGraph(); }
function setFocus(id) { graphFocus = id; $('#focus').value = id; history.replaceState(null, '', `#/graph/${slug(id)}`); drawGraph(); }
function drawGraph() {
    const svg = $('#graph');
    if (!svg)
        return;
    const width = 1000, height = 550;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    let rs = rel(graphFocus), ids = [graphFocus, ...rs.map(x => x.id)], cx = 500, cy = 275, r = Math.min(215, 120 + rs.length * 11);
    let nodes = ids.map((id, i) => ({ id, x: i === 0 ? cx : cx + Math.cos((i - 1) * 2 * Math.PI / rs.length - Math.PI / 2) * r, y: i === 0 ? cy : cy + Math.sin((i - 1) * 2 * Math.PI / rs.length - Math.PI / 2) * r }));
    const NS = 'http://www.w3.org/2000/svg';
    function mk(tag, attrs, parent = svg) { let e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); parent.appendChild(e); return e; }
    svg.innerHTML = '';
    let lines = rs.map((x, i) => mk('line', { class: 'edge', x1: cx, y1: cy, x2: nodes[i + 1].x, y2: nodes[i + 1].y }));
    nodes.forEach((n, i) => {
        let g = mk('g', { class: 'node ' + (i === 0 ? 'selected' : '') });
        let circle = mk('circle', { cx: n.x, cy: n.y, r: i === 0 ? 39 : 30 }, g);
        let t = mk('text', { x: n.x, y: n.y + 4, 'text-anchor': 'middle' }, g);
        t.textContent = n.id;
        g.addEventListener('pointerdown', e => { drag = { n, g, startX: e.clientX, startY: e.clientY, moved: false }; g.setPointerCapture(e.pointerId); });
        g.addEventListener('pointermove', e => {
            if (!drag || drag.g !== g)
                return;
            let box = svg.getBoundingClientRect(), dx = (e.clientX - drag.startX) * width / box.width, dy = (e.clientY - drag.startY) * height / box.height;
            if (Math.abs(dx) + Math.abs(dy) > 3)
                drag.moved = true;
            drag.startX = e.clientX;
            drag.startY = e.clientY;
            n.x = Math.max(45, Math.min(width - 45, n.x + dx));
            n.y = Math.max(45, Math.min(height - 45, n.y + dy));
            circle.setAttribute('cx', n.x);
            circle.setAttribute('cy', n.y);
            t.setAttribute('x', n.x);
            t.setAttribute('y', n.y);
            lines.forEach((l, j) => { l.setAttribute('x1', nodes[0].x); l.setAttribute('y1', nodes[0].y); l.setAttribute('x2', nodes[j + 1].x); l.setAttribute('y2', nodes[j + 1].y); });
        });
        g.addEventListener('pointerup', () => {
            if (drag && !drag.moved && i !== 0)
                setFocus(n.id);
            drag = null;
        });
        g.addEventListener('dblclick', () => location.hash = link(n.id));
        let title = mk('title', {}, g);
        title.textContent = n.id + ' — ' + (proto(n.id)?.summary || '');
    });
    $('#graph-help').textContent = `${graphFocus}: ${rs.length} прямых связей. Нажмите на соседний протокол, чтобы перестроить карту.`;
}
function aboutPage() {
    el.innerHTML = `
<div class="eyebrow">RESEARCH NOTES / 04</div>
<h1 class="page-title">О проекте</h1>
<p class="lead">Protocol Atlas — учебный проект о цифровой инфраструктуре и взаимосвязях сетевых технологий.</p>
<div class="scenario-grid">
<div class="panel"><h2>Цель</h2><p>Организовать знания о сетевых протоколах в единую систему, удобную для изучения и навигации.</p></div>
<div class="panel"><h2>Структура</h2><p>${P.length} тем объединены в ${C.length} тематических категорий. Карточки раскрывают назначение, принцип работы и применение технологий.</p></div>
<div class="panel"><h2>Метод систематизации</h2><p>Карта показывает прямые связи, а сценарии объединяют протоколы в цепочки взаимодействия. Связи могут обозначать зависимости, совместное применение или альтернативы.</p></div>
<div class="panel"><h2>Источники и ограничения</h2><p>Исходный ресурс — <a href="https://protocol-explorer-alpha.vercel.app/" target="_blank" rel="noopener" class="back">Protocol Explorer ↗</a>. Атлас представляет самостоятельную учебную систематизацию. Полное соответствие перечня тем и формулировок интерактивным урокам пока не подтверждено.</p></div>
</div>`;
}
function route() {
    let hash = decodeURIComponent(location.hash.replace(/^#\/?/, '')), parts = hash.split('/').filter(Boolean);
    document.querySelector('.sidebar').classList.remove('open');
    let section = parts[0] || 'home';
    if (section === 'protocol')
        detail(parts.slice(1).join('/'));
    else if (section === 'graph')
        graphPage(parts.slice(1).join('/') || 'HTTP');
    else if (section === 'scenarios')
        scenarioPage();
    else if (section === 'glossary')
        glossaryPage(parts.slice(1).join('/'));
    else if (section === 'models')
        modelsPage();
    else if (section === 'about')
        aboutPage();
    else
        home(section === 'category' ? parts[1] : null);
    $('#crumb').textContent = section === 'protocol' ? 'Атлас / ' + (parts[1] || '') : section === 'graph' ? 'Обзор / Топология связей' : section === 'scenarios' ? 'Обзор / Протоколы в действии' : section === 'glossary' ? 'Обзор / Терминология' : section === 'models' ? 'Обзор / Сетевые модели' : section === 'about' ? 'Обзор / О проекте' : 'Обзор / Атлас протоколов';
    document.querySelectorAll('.nav-link,.cat-link').forEach(a => a.classList.toggle('active', a.getAttribute('href') === location.hash));
    window.scrollTo(0, 0);
}
$('#side-cats').innerHTML = C.map(c => `<a class="cat-link" href="#/category/${c.id}"><span>${esc(c.name)}</span><small>${P.filter(p => p.category === c.id).length}</small></a>`).join('');
$('#menu').addEventListener('click', () => $('.sidebar').classList.toggle('open'));
window.addEventListener('hashchange', route);
route();
