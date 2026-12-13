/* ============ ИНТЕРАКТИВНАЯ КАРТА ============ */
var ICONS = {
  drop: '<svg viewBox="0 0 24 24" fill="var(--mk)"><path d="M12 3C12 3 5.5 10.5 5.5 15a6.5 6.5 0 0 0 13 0C18.5 10.5 12 3 12 3Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="var(--mk)"><path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17l-6.1 3.6 1.4-6.8L2.2 9.1l6.9-.8L12 2Z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="var(--mk)"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--mk)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5.5L4.8 18a2.3 2.3 0 0 0 2.1 3h10.2a2.3 2.3 0 0 0 2.1-3L14 8.5V3"/><path d="M7.5 14h9"/></svg>',
  cross: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--mk)" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',
  heli: '<svg viewBox="0 0 24 24" fill="var(--mk)"><path d="M7 3h10v2.4H7zM11 8h2v9h-2z"/><path d="M12 10 5 8v6l7 2 7-2V8l-7 2Z" opacity=".55"/><path d="M10 20h4v2h-4z"/></svg>',
  barrels: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--mk)" stroke-width="2"><circle cx="8" cy="8" r="3.4"/><circle cx="16" cy="8" r="3.4"/><circle cx="12" cy="16" r="3.4"/></svg>'
};
var G = { 1: '#e05c2a', 2: '#4a90c2', 3: '#3aa17e' };
var ENEMY = '#d94f30';

var COPY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
var CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>';

function fallbackCopy(text) {
  var ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.focus(); ta.select();
  try { document.execCommand('copy') } catch (e) { }
  document.body.removeChild(ta);
}
function copyText(text, btn) {
  function done() {
    btn.classList.add('copied');
    btn.innerHTML = CHECK_ICON;
    setTimeout(function () { btn.classList.remove('copied'); btn.innerHTML = COPY_ICON }, 1500);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done() });
  } else { fallbackCopy(text); done() }
}

/* ============ ЯЗЫКИ ============ */
var LANG = 'ru';
try { LANG = localStorage.getItem('ts-lang') || 'ru' } catch (e) { }
var __I18N = {
  ru: {
    docTitle: 'Резервуар', docDesc: 'Резервуар в Tiles Survive',
    h1: 'Гайд по рейду на Резервуар · Tiles Survive', kicker: 'Tiles Survive · гайд по рейду', heroTitle: 'Резервуар',
    r1t: 'Группа 1 · Помощники', r1s: 'поддержка на точках', r2t: 'Группа 2 · Защита', r2s: 'держит здания', r3t: 'Группа 3 · Бочки', r3s: 'качает бочки',
    ppl2: '2 чел', pplN: 'основа', ppl14: '14+ чел',
    heroHint: 'Тапай по меткам на карте — там всё расписано по объектам',
    s1h: 'Карта боя', s1tag: 'Тапай по меткам', mapToolbar: 'Объекты и задачи',
    fAll: 'Все', f1: 'Помощники', f2: 'Средние', f3: 'Бочки',
    mapHint: 'Щипок — зум · тап по метке — состав',
    mapPh: 'Выбери метку на карте — здесь появится описание объекта и задачи групп.',
    mapNote: '<b>Синие метки с буквами</b> — наши здания: на них стоят группы A–F, состав виден прямо на карте (приблизь или тапни метку). <b>Зелёные</b> — бочки, общая группа 3. <b>Красные</b> — точки противника.',
    s2h: 'Группы и задачи', s2tag: 'Тап — свернуть',
    g1t: 'Группа 1 · Помощники', g1s: 'только 2 игрока',
    g1p1: 'В помощники идут <b>только 3-й и 4-й по силе первого отряда</b> игроки. Они усиливают ключевые точки и подстраховывают защиту.',
    g1p2: 'Помощники не летают сбивать таймеры. Их задача — <b>держать назначенную точку</b> и помогать рядом, если защита проседает.',
    g1p3: '<b>Захват точки — 5 секунд.</b> Долгих таймеров больше нет: точка либо наша, либо противника. Помощники стоят там, где их поставили.',
    g2t: 'Группа 2 · Защита', g2s: 'Контроль зданий',
    g2p1: 'Обеспечиваем <b>контроль захваченных зданий</b>. Приоритет — <b>центральный резервуар</b>, <b>вертолетная площадка</b> и <b>военный завод</b>: на каждом по <b>три сильных игрока</b>.',
    g2p2: 'Распределяемся по 2–3 человека, в каждой связке — <b>один защищающий</b>: он следит за гарнизоном и обновляет его релоком, если в гарнизоне <b>меньше 50%</b> — отошёл в сторону, вода качается дальше, а в гарнизон идёт уже полный отряд. Остальные 1–2 человека сжигают противника или выигрывают время на переотправку.',
    g2p3: 'Если жгут: 1 и 2 дома, <b>3-й в гарнизон</b>. Если не жгут: в гарнизон 1 отряд, галочки на 2 и 3.',
    g3t: 'Группа 3 · Фарм', g3s: 'Качаем бочки',
    g3p1: 'До появления бочек — <b>смотрим на карту и летим туда, где больше всего боёв</b>: сжигаем противников, садимся в гарнизоны, помогаем захватывать здания. Задача — набить <b>180 000 личных очков</b>: сидя на бочках, такой возможности не будет.',
    g3p2: 'После появления бочек сидим <b>только на бочках</b>, отрядами 2–5. На бочки идут <b>все оставшиеся игроки</b>.',
    g3warn: '1-й отряд всегда дома и с галочками на воротах — иначе телепорт за ленту собьёт сбор сразу с нескольких точек. Если противник сильный: качаем 3–5 отрядами, 1 и 2 дома.',
    sq1: '1 отряд', sq2: '2 отряд', sq3: '3 отряд', sqHome: '1 дома', sq25: '2–5 отряды',
    s3h: 'Центральный резервуар', s3tag: 'Три сильнейших',
    scIf1: 'Кто стоит', sc1h: 'Состав', sc1v: '3 сильнейших',
    sc1p: 'На центральном резервуаре сидят <b>три самых сильных игрока</b>, не считая помощников.',
    scIf2: 'Задача', sc2h: 'Тактика', sc2v: 'Держим точку',
    sc2p: 'Никаких вылетов на сбитие таймера. <b>Захват — 5 секунд</b>: либо точка наша, либо противника. Держим центр и не покидаем его.',
    s4h: 'Распределение игроков', s4tag: 'Баланс по силам',
    searchPh: 'Поиск по нику…', fg1: 'Группа 1', thPlayer: 'Игрок', thGroup: 'Группа',
    tblFoot: 'I, II, III — сила отрядов · ✓ — отряд с галкой: остаётся на воротах · синяя буква — группа по точкам (A–F)',
    s5h: 'Назначение по точкам', s5tag: 'Авто по силе · копируй состав',
    as2: 'Группа 2 · кто где стоит', as2hint: 'Координация по буквам: центр — группа A, завод — B, вертолётка — C, дальше D–F по два человека. Иконка копирования — скопировать состав группы для чата.',
    as1: 'Помощники', as1hint: '3-й и 4-й по силе первого отряда. Стоят на назначенных точках и не летают сбивать таймеры.',
    asNote: '<b>Захват — 5 секунд.</b> Долгих таймеров нет: точка либо наша, либо противника. Поэтому не «сбиваем время», а <b>держим свои точки</b> и не покидаем их.',
    s6h: 'Резерв · замены', s6tag: 'Каждый выходит 1 раз',
    resHint: 'Замена делается <b>один раз за ивент</b>. Каждому резервисту подобран <b>уникальный игрок</b> — 1 резерв заменяет 1 игрока. Тапни «Заменить», и резервист встанет в таблицу, на точку и в пары вместо выбывшего.',
    s7h: 'Схема телепортации', s7tag: 'Тапай по шагам',
    tls1t: 'Минута 0', tls1v: 'Бесплатно', tls2t: 'Через 1 мин', tls2v: '1 релокатор', tls3t: 'Ещё через мин', tls3v: 'Бесплатно', tls4t: 'Далее', tls4v: 'Повторяем',
    tl0: '<b>Переместились бесплатно</b> — начался таймер перезарядки телепорта. Дальше действуем по схеме и экономим релокаторы и алмазы.',
    tl1: '<b>Через 1 минуту</b> можно переместиться снова — цена манёвра <b>1 релокатор</b>.',
    tl2: '<b>Ещё через минуту</b> таймер прошёл — телепорт снова <b>бесплатный</b>.',
    tl3: 'Цикл <b>бесконечный</b>: бесплатно → 1 релокатор → бесплатно. Так сохраняем и релокаторы, и алмазы.',
    s8h: 'Перед боем', s8tag: 'Чек-лист',
    ck1: '<b>Глушитель разведки включён</b> — абсолютно все игроки, стоя за лентой до начала боя.',
    ck2: '<b>Галочки на отрядах проставлены</b> — по своей группе: Гр.1 → 2 и 3; Гр.2 → 1 и 2; Гр.3 → 1-й дома с галочками на воротах.',
    ck3: '<b>Знаю свою группу и задачу</b> — держим точки / контроль зданий / бочки.',
    ck4: '<b>Чат рейда открыт</b> — читаем внимательно с момента начала резервуара.',
    ck5: '<b>Релокаторы и релок готовы</b> — для схемы телепортации и обновления гарнизона.',
    cpReady: 'Готовность', cpDone: ' · К бою готовы!',
    s9h: 'Общие правила', s9tag: 'Всё только по плану', doH: 'Делаем', dontH: 'Не делаем',
    rl1: '<b>Группы 2 и 3 держат свои точки</b> — бочки и точки захвата не покидаем.',
    rl2: '<b>Никто не летает сбивать таймеры</b> — захват идёт 5 секунд, это бессмысленно.',
    rl3: '<b>Читаем чат рейда</b> — он открывается в момент начала резервуара.',
    rl4: '<b>Защищающий обновляет гарнизон релоком</b>, если в нём меньше 50%.',
    rl5: '<b>Захват точки — 5 секунд</b>: либо точка наша, либо противника. Держим то, что заняли.',
    rl6: '<b>Телепортируемся по таймеру</b> — бесплатно / 1 релокатор / бесплатно.',
    rn1: '<b>Никуда с точек не бежим</b> и никого не спасаем — всё только по плану.',
    rn2: '<b>Помощники и средние не летят на сбитие</b> — такого манёвра больше нет.',
    rn3: '<b>Группа 3 не ставит 1-й отряд на бочки</b> — собьётся сбор с нескольких точек.',
    rn4: '<b>Не заходим без глушителя разведки</b> — ни один игрок.',
    rn5: '<b>Не тратим алмазы на телепорты</b> — есть бесконечная схема с релокаторами.',
    ft1: 'Резервуар · Tiles Survive · гайд по событию', ft2: 'Вода побеждает камень',
    dkMap: 'Карта', dkRoster: 'Состав', dkAssign: 'Точки', dkRes: 'Резерв', dkRules: 'Правила',
    zFull: 'Во весь экран', zFit: 'Вся карта', zIn: 'Приблизить', zOut: 'Отдалить', shClose: 'Закрыть',
    grp: 'Группа', grpL: 'группа',
    mkStand: 'Стоят сейчас:', mkShared: 'Общая группа:', mkSharedTail: 'рассаживаются сами по свободным бочкам.', mkBarrels: 'Бочки · группа 3',
    power: 'Сила', showMap: 'Показать на карте', pair: 'Пара',
    solo: 'Соло', soloNote: 'без напарника',
    and: 'и', copyBtn: 'Скопировать',
    subFor: 'вместо', subRs: 'из резерва, за', subtag: 'резерв',
    resMatch: 'Ближайший по силе I отряда:', resMatchTarget: 'Целевая замена:', resBtn: 'Заменить:', resOut1: 'Вышел вместо', resOut2: 'уже в таблице, на точке и в парах.', resUndo: 'Отменить замену', resNone: 'Некого заменять.',
    roles: { 'Помощники': 'Помощники', 'Средние': 'Средние', 'Бочки': 'Бочки' },
    blds: ['Центральный резервуар', 'Военный завод', 'Вертолетная площадка', 'Комплекс разработки', 'Солнечная электростанция', 'Водоочистительный центр'],
    marks: null
  },
  en: {
    docTitle: 'Reservoir', docDesc: 'Reservoir Raid guide — Tiles Survive',
    h1: 'Reservoir Raid guide · Tiles Survive', kicker: 'Tiles Survive · raid guide', heroTitle: 'Reservoir',
    r1t: 'Group 1 · Helpers', r1s: 'support on points', r2t: 'Group 2 · Defense', r2s: 'holds the buildings', r3t: 'Group 3 · Barrels', r3s: 'farms the barrels',
    ppl2: '2 players', pplN: 'main', ppl14: '14+ players',
    heroHint: 'Tap the markers on the map — every object is explained there',
    s1h: 'Battle Map', s1tag: 'Tap the markers', mapToolbar: 'Objects & tasks',
    fAll: 'All', f1: 'Helpers', f2: 'Mid', f3: 'Barrels',
    mapHint: 'Pinch to zoom · tap a marker for the squad',
    mapPh: 'Pick a marker on the map — the object info and group tasks will appear here.',
    mapNote: '<b>Blue markers with letters</b> — our buildings: groups A–F hold them, squads are shown right on the map (zoom in or tap a marker). <b>Green</b> — barrels, shared group 3. <b>Red</b> — enemy points.',
    s2h: 'Groups & tasks', s2tag: 'Tap to collapse',
    g1t: 'Group 1 · Helpers', g1s: 'only 2 players',
    g1p1: 'Only the <b>3rd and 4th strongest first squads</b> become helpers. They reinforce key points and back up the defense.',
    g1p2: 'Helpers do not fly to break timers. Their job is to <b>hold the assigned point</b> and help nearby if the defense is crumbling.',
    g1p3: '<b>Capturing a point takes 5 seconds.</b> There are no long timers anymore: a point is either ours or the enemy\u2019s. Helpers stay where they are placed.',
    g2t: 'Group 2 · Defense', g2s: 'Building control',
    g2p1: 'We keep <b>control of captured buildings</b>. Priority — the <b>central reservoir</b>, the <b>helipad</b> and the <b>munitions factory</b>: <b>three strong players</b> on each.',
    g2p2: 'We split into teams of 2–3, each with <b>one defender</b>: he watches the garrison and refreshes it with a reloc; if the garrison is <b>below 50%</b> — step aside, water keeps flowing, and a full squad marches in. The other 1–2 players burn the enemy or buy time for redeployment.',
    g2p3: 'If burned: squads 1 and 2 home, <b>3rd in garrison</b>. If not: squad 1 in garrison, checkmarks on 2 and 3.',
    g3t: 'Group 3 · Farm', g3s: 'Farming barrels',
    g3p1: 'Before barrels appear — <b>watch the map and fly where the fighting is hottest</b>: burn enemies, sit in garrisons, help capture buildings. The goal is <b>180,000 solo points</b> — sitting on barrels you will not get there.',
    g3p2: 'After barrels appear we sit <b>on barrels only</b>, in squads 2–5. <b>All remaining players</b> go to the barrels.',
    g3warn: 'Squad 1 always stays home with gate checkmarks — otherwise teleporting behind the line breaks farming on several points at once. If the enemy is strong: farm in squads 3–5, squads 1 and 2 home.',
    sq1: 'Squad 1', sq2: 'Squad 2', sq3: 'Squad 3', sqHome: '1 at home', sq25: 'Squads 2–5',
    s3h: 'Central Reservoir', s3tag: 'Three strongest',
    scIf1: 'Who holds it', sc1h: 'Roster', sc1v: '3 strongest',
    sc1p: 'The <b>three strongest players</b>, not counting helpers, sit on the central reservoir.',
    scIf2: 'Tactic', sc2h: 'Approach', sc2v: 'Hold the point',
    sc2p: 'No timer-breaking flights. <b>Capture takes 5 seconds</b>: a point is either ours or the enemy\u2019s. Hold the center and never leave it.',
    s4h: 'Player Assignments', s4tag: 'Power balance',
    searchPh: 'Search by nickname…', fg1: 'Group 1', thPlayer: 'Player', thGroup: 'Group',
    tblFoot: 'I, II, III — squad power · ✓ — checked squad: stays at the gates · blue letter — point group (A–F)',
    s5h: 'Point Assignments', s5tag: 'Auto by power · copy the roster',
    as2: 'Group 2 · positions', as2hint: 'Coordination by letters: center — group A, factory — B, helipad — C, then D–F with two players each. The copy icon copies the group roster for the chat.',
    as1: 'Helpers', as1hint: 'The 3rd and 4th strongest of the first squads. They stay on assigned points and do not fly to break timers.',
    asNote: '<b>Capture takes 5 seconds.</b> There are no long timers: a point is either ours or the enemy\u2019s. So we don\u2019t \u201cbreak the time\u201d — we <b>hold our points</b> and never leave them.',
    s6h: 'Reserve · Substitutions', s6tag: 'Each subs in once',
    resHint: 'Substitution happens <b>once per event</b>. Each reserve player is matched with a <b>unique</b> player — 1 reserve replaces 1 player. Tap "Substitute" and the reserve takes his place in the table, on the point and in the pairs.',
    s7h: 'Teleport Scheme', s7tag: 'Tap the steps',
    tls1t: 'Minute 0', tls1v: 'Free', tls2t: 'After 1 min', tls2v: '1 relocator', tls3t: '1 more min', tls3v: 'Free', tls4t: 'Then', tls4v: 'Repeat',
    tl0: '<b>Teleported for free</b> — the teleport cooldown has started. Keep following the scheme to save relocators and gems.',
    tl1: '<b>After 1 minute</b> you can teleport again — the move costs <b>1 relocator</b>.',
    tl2: '<b>One more minute</b> and the cooldown is over — teleport is <b>free</b> again.',
    tl3: 'The cycle is <b>endless</b>: free → 1 relocator → free. This way we save both relocators and gems.',
    s8h: 'Before the Battle', s8tag: 'Checklist',
    ck1: '<b>Scout jammer is on</b> — absolutely every player, standing behind the line before the battle starts.',
    ck2: '<b>Squad checkmarks are set</b> — by group: Gr.1 → 2 and 3; Gr.2 → 1 and 2; Gr.3 → squad 1 home with gate checkmarks.',
    ck3: '<b>I know my group and task</b> — holding points / holding buildings / barrels.',
    ck4: '<b>Raid chat is open</b> — read it carefully from the moment the reservoir starts.',
    ck5: '<b>Relocators and reloc are ready</b> — for the teleport scheme and garrison refresh.',
    cpReady: 'Readiness', cpDone: ' · Battle ready!',
    s9h: 'General Rules', s9tag: 'Everything by the plan', doH: 'Do', dontH: 'Don\u2019t',
    rl1: '<b>Groups 2 and 3 hold their points</b> — never leave barrels or capture points.',
    rl2: '<b>No one flies to break timers</b> — capture takes 5 seconds, it makes no sense.',
    rl3: '<b>Read the raid chat</b> — it opens when the reservoir starts.',
    rl4: '<b>The defender refreshes the garrison with a reloc</b> when it drops below 50%.',
    rl5: '<b>Capturing takes 5 seconds</b>: a point is either ours or the enemy\u2019s. Hold what you took.',
    rl6: '<b>Teleport by the timer</b> — free / 1 relocator / free.',
    rn1: '<b>We don\u2019t run anywhere from our points</b> and save no one — everything by the plan.',
    rn2: '<b>Helpers and mid players don\u2019t fly to break</b> — that maneuver no longer exists.',
    rn3: '<b>Group 3 doesn\u2019t put squad 1 on barrels</b> — it breaks farming on several points.',
    rn4: '<b>No one enters without a scout jammer</b> — not a single player.',
    rn5: '<b>We don\u2019t spend gems on teleports</b> — there is an endless relocator scheme.',
    ft1: 'Reservoir · Tiles Survive · event guide', ft2: 'Water beats rock',
    dkMap: 'Map', dkRoster: 'Roster', dkAssign: 'Points', dkRes: 'Reserve', dkRules: 'Rules',
    zFull: 'Fullscreen', zFit: 'Fit map', zIn: 'Zoom in', zOut: 'Zoom out', shClose: 'Close',
    grp: 'Group', grpL: 'group',
    mkStand: 'Stationed now:', mkShared: 'Shared group:', mkSharedTail: 'players seat themselves on free barrels.', mkBarrels: 'Barrels · group 3',
    power: 'Power', showMap: 'Show on map', pair: 'Pair',
    solo: 'Solo', soloNote: 'no partner',
    and: 'and', copyBtn: 'Copy',
    subFor: 'replacing', subRs: 'from reserve for', subtag: 'reserve',
    resMatch: 'Closest by squad I power:', resMatchTarget: 'Targeted substitution:', resBtn: 'Substitute:', resOut1: 'Subbed in for', resOut2: 'already in the table, on the point and in pairs.', resUndo: 'Undo substitution', resNone: 'No one to replace.',
    roles: { 'Помощники': 'Helpers', 'Средние': 'Mid', 'Бочки': 'Barrels' },
    blds: ['Central Reservoir', 'Munitions Factory', 'Abandoned Helipad', 'Dev Compound', 'Solar Power Station', 'Water Treatment Center'],
    marks: [
      { t: 'Central Reservoir', d: '<b>Three strongest players</b> hold the center. No timer-breaking flights: <b>capture takes 5 seconds</b>. Hold it and don\u2019t leave.' },
      { t: 'Dev Compound · group D', d: 'Our building. Held by <b>group D</b> — two mid players. We never leave our point and don\u2019t fly to help.' },
      { t: 'Munitions Factory · group B', d: '<b>Group 2 priority.</b> <b>Group B — three strong</b> mid players stand here. The defender refreshes the garrison with a reloc when it drops <b>below 50%</b>.' },
      { t: 'Abandoned Helipad · group C', d: '<b>Group 2 priority</b> — the helipad from the plan, <b>group C</b> (three players) stands here. Keep the garrison full: if burned — squads 1 and 2 home, 3rd in garrison.' },
      { t: 'Solar Power Station · group E', d: 'Our building. Held by <b>group E</b> — two players. We never leave our points and don\u2019t fly to help.' },
      { t: 'Water Treatment Center · group F', d: 'Our building. Holding after capture — <b>group F</b> (two players).' },
      { t: 'Water Treatment Center · group F', d: 'Our building. Holding after capture — <b>group F</b> (two players).' },
      { t: 'Water Processing Plant', d: 'Capture point. Follow the plan: <b>helpers and mid players</b> hold it.' },
      { t: 'Water Processing Plant', d: 'Capture point. Follow the plan: <b>helpers and mid players</b> hold it.' },
      { t: 'Water Processing Plant · enemy', d: 'Enemy point. <b>We do not fly to break timers</b> — capture takes 5 seconds. Hold our own objects.' },
      { t: 'Water Processing Plant · enemy', d: 'Enemy point. <b>We do not fly to break timers</b> — capture takes 5 seconds. Hold our own objects.' },
      { t: 'Barrels · group 3', d: '<b>Group 3 is shared across all barrels.</b> Barrels appear during the event: seat yourselves on free ones, in squads 2–5. Squad 1 always stays home with gate checkmarks.' },
      { t: 'Barrels · group 3', d: '<b>Group 3 is shared across all barrels.</b> Barrels appear during the event: seat yourselves on free ones, in squads 2–5. Squad 1 always stays home with gate checkmarks.' },
      { t: 'Barrels · group 3', d: '<b>Group 3 is shared across all barrels.</b> Barrels appear during the event: seat yourselves on free ones, in squads 2–5. Squad 1 always stays home with gate checkmarks.' },
      { t: 'Barrels · group 3', d: '<b>Group 3 is shared across all barrels.</b> Barrels appear during the event: seat yourselves on free ones, in squads 2–5. Squad 1 always stays home with gate checkmarks.' }
    ]
  },
  ja: {
    docTitle: '貯水池', docDesc: 'Tiles Survive 貯水池レイド攻略',
    h1: '貯水池レイド攻略 · Tiles Survive', kicker: 'Tiles Survive · レイド攻略', heroTitle: '貯水池',
    r1t: 'グループ1 · ヘルパー', r1s: '拠点のサポート', r2t: 'グループ2 · 防衛', r2s: '建物を維持', r3t: 'グループ3 · タル', r3s: 'タルを回収',
    ppl2: '2人', pplN: 'メイン', ppl14: '14人以上',
    heroHint: 'マップのマーカーをタップ — 各オブジェクトの詳細が表示されます',
    s1h: '戦闘マップ', s1tag: 'マーカーをタップ', mapToolbar: 'オブジェクトとタスク',
    fAll: 'すべて', f1: 'ヘルパー', f2: '中間', f3: 'タル',
    mapHint: 'ピンチでズーム · マーカーをタップで編成',
    mapPh: 'マップのマーカーを選択すると、オブジェクトの説明とグループのタスクが表示されます。',
    mapNote: '<b>文字付きの青いマーカー</b> — 味方の建物：グループA〜Fが配置されています。編成はマップ上に直接表示されます（ズームまたはタップ）。<b>緑</b> — タル、共通グループ3。<b>赤</b> — 敵ポイント。',
    s2h: 'グループとタスク', s2tag: 'タップで折りたたむ',
    g1t: 'グループ1 · ヘルパー', g1s: '2人のみ',
    g1p1: 'ヘルパーには<b>第1分隊の戦力3位と4位</b>のプレイヤーだけが入ります。要所を強化し、防衛をバックアップします。',
    g1p2: 'ヘルパーはタイマー破壊には飛びません。任務は<b>割り当てられた拠点を維持</b>し、防衛が崩れそうなら近くで助けることです。',
    g1p3: '<b>拠点の占領は5秒。</b>長いタイマーはありません：拠点は味方か敵のどちらかです。ヘルパーは配置された場所から動きません。',
    g2t: 'グループ2 · 防衛', g2s: '建物管理',
    g2p1: '<b>占領した建物の管理</b>を行います。優先は<b>中央貯水池</b>、<b>ヘリポート</b>、<b>軍需工場</b>：それぞれ<b>3人の強いプレイヤー</b>が配置。',
    g2p2: '2〜3人のチームに分かれ、各チームに<b>防衛役1名</b>：駐屯地を監視し、<b>50%未満</b>になったらリロケで更新 — 横に退き、水は流れ続け、満員の分隊が駐屯地に入る。残りの1〜2人は敵を燃やすか、再配置の時間を稼ぐ。',
    g2p3: '燃やされた場合：1と2は拠点、<b>3番が駐屯地へ</b>。燃やされていない場合：1番が駐屯地、2と3にチェック。',
    g3t: 'グループ3 · ファーム', g3s: 'タルを回収',
    g3p1: 'タルが出現する前 — <b>マップを見て、戦闘が多い場所へ飛ぶ</b>：敵を燃やし、駐屯地に座り、建物の占領を手伝う。目標は<b>個人ポイント180,000</b>：タルに座っていては達成できない。',
    g3p2: 'タル出現後は<b>タルにのみ</b>座り、分隊2〜5で活動。<b>残りの全プレイヤー</b>がタルへ向かいます。',
    g3warn: '1番分隊は常に拠点でゲートにチェック — そうでないとライン後方へのテレポートで複数ポイントの回収が崩れる。敵が強い場合：分隊3〜5で回収、1と2は拠点。',
    sq1: '分隊1', sq2: '分隊2', sq3: '分隊3', sqHome: '1は拠点', sq25: '分隊2〜5',
    s3h: '中央貯水池', s3tag: '最強3人',
    scIf1: '誰が守る', sc1h: '編成', sc1v: '最強3人',
    sc1p: '中央貯水池には、ヘルパーを除く<b>最強の3人</b>が座ります。',
    scIf2: '戦術', sc2h: 'アプローチ', sc2v: '拠点を維持',
    sc2p: 'タイマー破壊の飛行はありません。<b>占領は5秒</b>：拠点は味方か敵のどちらかです。中央を維持し、離れません。',
    s4h: 'プレイヤー配置', s4tag: '戦力バランス',
    searchPh: 'ニックネームで検索…', fg1: 'グループ1', thPlayer: 'プレイヤー', thGroup: 'グループ',
    tblFoot: 'I、II、III — 分隊戦力 · ✓ — チェック付き分隊：ゲートに残る · 青い文字 — ポイントグループ（A〜F）',
    s5h: 'ポイント配置', s5tag: '戦力で自動 · 編成をコピー',
    as2: 'グループ2 · 配置', as2hint: '文字で連携：中央 — グループA、工場 — B、ヘリポート — C、以降D〜Fに各2人。コピーアイコンでグループ編成をチャット用にコピー。',
    as1: 'ヘルパー', as1hint: '第1分隊の戦力3位と4位。割り当てられた拠点に立ち、タイマー破壊には飛びません。',
    asNote: '<b>占領は5秒。</b>長いタイマーはありません：拠点は味方か敵のどちらかです。だから「時間を削る」のではなく、<b>自分の拠点を維持</b>し、離れません。',
    s6h: 'リザーブ · 交代', s6tag: '各1回交代',
    resHint: '交代は<b>イベント中1回</b>。各リザーブプレイヤーには<b>固有</b>のプレイヤーがマッチング — リザーブ1人がプレイヤー1人を交代。「交代」をタップすると、リザーブがテーブル、ポイント、ペアの代わりに入ります。',
    s7h: 'テレポートスキーム', s7tag: 'ステップをタップ',
    tls1t: '分0', tls1v: '無料', tls2t: '1分後', tls2v: 'リロケ1', tls3t: 'さらに1分後', tls3v: '無料', tls4t: '以降', tls4v: '繰り返し',
    tl0: '<b>無料でテレポート</b> — テレポートクールダウン開始。以降スキームに従い、リロケと宝石を節約。',
    tl1: '<b>1分後</b>に再度テレポート可能 — 移動コストは<b>リロケ1</b>。',
    tl2: '<b>さらに1分</b>でクールダウン終了 — テレポートは再び<b>無料</b>。',
    tl3: 'サイクルは<b>無限</b>：無料 → リロケ1 → 無料。リロケも宝石も節約できる。',
    s8h: '戦闘前', s8tag: 'チェックリスト',
    ck1: '<b>偵察ジャマーON</b> — 戦闘開始前にラインの後ろに立つ全プレイヤー。',
    ck2: '<b>分隊のチェック完了</b> — グループ別：Gr.1 → 2と3、Gr.2 → 1と2、Gr.3 → 1番は拠点でゲートにチェック。',
    ck3: '<b>自分のグループとタスクを把握</b> — 拠点維持 / 建物維持 / タル。',
    ck4: '<b>レイドチャットを開く</b> — 貯水池開始時から注意深く読む。',
    ck5: '<b>リロケとリロケ準備OK</b> — テレポートスキームと駐屯地更新のため。',
    cpReady: '準備度', cpDone: ' · 戦闘準備完了！',
    s9h: '一般ルール', s9tag: 'すべて計画通りに', doH: 'やること', dontH: 'やらないこと',
    rl1: '<b>グループ2と3は自分のポイントを維持</b> — タルと占領ポイントを離れない。',
    rl2: '<b>誰もタイマー破壊に飛ばない</b> — 占領は5秒、意味がない。',
    rl3: '<b>レイドチャットを読む</b> — 貯水池開始時に開く。',
    rl4: '<b>防衛役が駐屯地をリロケで更新</b>、50%未満になったら。',
    rl5: '<b>占領は5秒</b>：拠点は味方か敵のどちらか。取ったものを維持する。',
    rl6: '<b>タイマー通りにテレポート</b> — 無料 / リロケ1 / 無料。',
    rn1: '<b>ポイントから離れない</b>、誰も救わない — すべて計画通り。',
    rn2: '<b>ヘルパーと中間はタイマー破壊に飛ばない</b> — その機動はもうない。',
    rn3: '<b>グループ3は1番分隊をタルに置かない</b> — 複数ポイントの回収が崩れる。',
    rn4: '<b>偵察ジャマーなしで入らない</b> — 誰一人として。',
    rn5: '<b>テレポートに宝石を使わない</b> — リロケの無限スキームがある。',
    ft1: '貯水池 · Tiles Survive · イベント攻略', ft2: '水は岩に勝つ',
    dkMap: 'マップ', dkRoster: '編成', dkAssign: 'ポイント', dkRes: 'リザーブ', dkRules: 'ルール',
    zFull: '全画面', zFit: '全体表示', zIn: '拡大', zOut: '縮小', shClose: '閉じる',
    grp: 'グループ', grpL: 'グループ',
    mkStand: '現在の配置：', mkShared: '共通グループ：', mkSharedTail: '空いているタルに自分で座ります。', mkBarrels: 'タル · グループ3',
    power: '戦力', showMap: 'マップで表示', pair: 'ペア',
    solo: 'ソロ', soloNote: 'パートナーなし',
    and: 'と', copyBtn: 'コピー',
    subFor: 'の代わり：', subRs: 'リザーブから、代わりに', subtag: 'リザーブ',
    resMatch: '分隊I戦力が最も近い：', resMatchTarget: '目標の交代：', resBtn: '交代：', resOut1: 'の代わりに出場：', resOut2: 'はすでにテーブル、ポイント、ペアに配置済み。', resUndo: '交代を取り消す', resNone: '交代対象がいません。',
    roles: { 'Помощники': 'ヘルパー', 'Средние': '中間', 'Бочки': 'タル' },
    blds: ['中央貯水池', '軍需工場', '放棄されたヘリポート', '開発複合施設', '太陽光発電所', '水処理センター'],
    marks: [
      { t: '中央貯水池', d: '<b>最強の3人</b>が中央を維持。タイマー破壊の飛行はなし：<b>占領は5秒</b>。維持して離れない。' },
      { t: '開発複合施設 · グループD', d: '味方の建物。<b>グループD</b>が維持 — 中間プレイヤー2人。自分のポイントを離れず、助けにも行かない。' },
      { t: '軍需工場 · グループB', d: '<b>グループ2の優先。</b>ここには<b>グループB — 強い中間3人</b>が配置。防衛役は駐屯地が<b>50%未満</b>になったらリロケで更新。' },
      { t: '放棄されたヘリポート · グループC', d: '<b>グループ2の優先</b> — 計画のヘリポート、<b>グループC</b>（3人）が配置。駐屯地を満員に保つ：燃やされたら — 1と2は拠点、3番が駐屯地へ。' },
      { t: '太陽光発電所 · グループE', d: '味方の建物。<b>グループE</b>が維持 — 2人。自分のポイントを離れず、助けにも行かない。' },
      { t: '水処理センター · グループF', d: '味方の建物。占領後の維持 — <b>グループF</b>（2人）。' },
      { t: '水処理センター · グループF', d: '味方の建物。占領後の維持 — <b>グループF</b>（2人）。' },
      { t: '水処理プラント', d: '占領ポイント。計画通りに：<b>ヘルパーと中間</b>が維持。' },
      { t: '水処理プラント', d: '占領ポイント。計画通りに：<b>ヘルパーと中間</b>が維持。' },
      { t: '水処理プラント · 敵', d: '敵ポイント。<b>タイマー破壊には飛ばない</b> — 占領は5秒。自分のオブジェクトを維持。' },
      { t: '水処理プラント · 敵', d: '敵ポイント。<b>タイマー破壊には飛ばない</b> — 占領は5秒。自分のオブジェクトを維持。' },
      { t: 'タル · グループ3', d: '<b>グループ3はすべてのタルで共通。</b>タルはイベント中に出現：空いているものに自分で座り、分隊2〜5で。1番分隊は常に拠点でゲートにチェック。' },
      { t: 'タル · グループ3', d: '<b>グループ3はすべてのタルで共通。</b>タルはイベント中に出現：空いているものに自分で座り、分隊2〜5で。1番分隊は常に拠点でゲートにチェック。' },
      { t: 'タル · グループ3', d: '<b>グループ3はすべてのタルで共通。</b>タルはイベント中に出現：空いているものに自分で座り、分隊2〜5で。1番分隊は常に拠点でゲートにチェック。' },
      { t: 'タル · グループ3', d: '<b>グループ3はすべてのタルで共通。</b>タルはイベント中に出現：空いているものに自分で座り、分隊2〜5で。1番分隊は常に拠点でゲートにチェック。' }
    ]
  }
};
window.__I18N = __I18N;

function t(k) { var L = __I18N[LANG] || __I18N.ru; return (L[k] !== undefined ? L[k] : (__I18N.ru[k] !== undefined ? __I18N.ru[k] : k)) }

/* ============ СОСТАВ (ОБНОВЛЁН) ============ */

var ROSTER = [
  /* ===== ГРУППА 1 · ПОМОЩНИКИ (3-й и 4-й по силе I отряда) ===== */
  { n: 'ᴀSᴀᴄʜᴀɴ さ3', g: 1, role: 'Помощники', p: [126, 106], gates: [2, 3] },
  { n: '✇Jet✇',       g: 1, role: 'Помощники', p: [132, 100], gates: [2, 3] },

  /* ===== ГРУППА 2 · ЗАЩИТА (с силой) ===== */
  { n: 'Ms᭄ᴅᴇvɪʟᵝᵒˢˢ', g: 2, role: 'Средние', p: [162, 142], gates: [] },
  { n: 'MigRa',        g: 2, role: 'Средние', p: [163, 120], gates: [] },
  { n: 'ニキマサ',      g: 2, role: 'Средние', p: [145, 105], gates: [] },
  { n: 'michu',        g: 2, role: 'Средние', p: [126, 94],  gates: [] },
  { n: 'Strike',       g: 2, role: 'Средние', p: [126, 96],  gates: [] },
  { n: 'Pika',         g: 2, role: 'Средние', p: [121, 88],  gates: [] }, // из резерва, но с силой — можно оставить в основе
  { n: 'Повелитель',   g: 2, role: 'Средние', p: [117, 80],  gates: [] },
  { n: 'Elena',        g: 2, role: 'Средние', p: [112, 72],  gates: [] },
  { n: 'ПринцеssaДури',g: 2, role: 'Средние', p: [110, 79],  gates: [] },
  { n: 'Харон',        g: 2, role: 'Средние', p: [105, 96],  gates: [] },
  { n: 'KaNo',         g: 2, role: 'Средние', p: [103, 69],  gates: [] },
  { n: 'Chedrik',      g: 2, role: 'Средние', p: [101, 72],  gates: [] },
  { n: 'Вишенка',      g: 2, role: 'Средние', p: [96, 61],   gates: [] },
  { n: 'Vantera',      g: 2, role: 'Средние', p: [94, 62],   gates: [] },
  { n: 'maa.horoshaya',g: 2, role: 'Средние', p: [92, 74],   gates: [] },
  { n: 'Athena.',      g: 2, role: 'Средние', p: [89, 64],   gates: [] },
  { n: 'Lilu',         g: 2, role: 'Средние', p: [80, 63],   gates: [] },
  { n: 'Ана 4а',       g: 2, role: 'Средние', p: [79, 58],   gates: [] },
  { n: 'ros',          g: 2, role: 'Средние', p: [76, 69],   gates: [] },

  /* ===== ГРУППА 3 · БОЧКИ (максимум 5, без силы — сюда) ===== */
  { n: 'КАК ТО ТАК',   g: 3, role: 'Бочки', p: null, gates: [1] },
  { n: 'Koalaty',      g: 3, role: 'Бочки', p: null, gates: [1] },
  { n: 'Ryouokay ¿?',  g: 3, role: 'Бочки', p: null, gates: [1] },
  { n: 'OUNCE',        g: 3, role: 'Бочки', p: [60, 55], gates: [1] },
  { n: 'Annkor',       g: 3, role: 'Бочки', p: [80, 49], gates: [1] }
];

var RES = [
  { n: 'Pepe',             p: null },
  { n: 'Strawberry Moon',  p: null },
  { n: 'Milfa007',         p: null },
  { n: 'おっちゃん♡',       p: [84, 54] },
  { n: 'гусь.',            p: [86, 58] },
  { n: 'БеZумный♠',        p: null },
  { n: 'Коба',             p: [80, 51] },
  { n: 'Мила',             p: [75, 52] },
  { n: 'ミルフィーユ',      p: [72, 49] },
  { n: 'p0n4i',            p: [74, 47] },
  { n: 'Иван К',           p: [84, 59] },
  { n: 'Батон',            p: [75, 58] }
];
RES.forEach(function (r) { r.used = false; r.sub = null; r._target = null });


var G3 = [], MID = [], G1A = [], G1H = [], PAIRS = [], STAGE_PAIRS = [], P = {};

function gateCell(v, g) { return v == null ? '—' : (v + (g ? ' <span class="gate" title="Отряд остаётся на воротах">✓</span>' : '')) }
function roleT(role) { var R = (window.__I18N && __I18N[LANG].roles) || {}; return R[role] || role }

function renderRoster() {
  var tb = document.getElementById('rosterBody'); if (!tb) return; tb.innerHTML = '';
  ROSTER.forEach(function (r) {
    var tr = document.createElement('tr');
    tr.className = 'g' + r.g + (r.replaced || r.rs ? ' sub' : ''); tr.dataset.g = r.g;
    tr.innerHTML = '<td class="name">' + r.n + (r.replaced ? '<span class="subnote">' + t('subFor') + ' ' + r.replaced + '</span>' : '') + (r.rs ? '<span class="subnote">' + t('subRs') + ' ' + r.rs + '</span>' : '') + '</td>'
      + '<td><span class="gtag">' + roleT(r.role) + '</span>' + (r.replaced || r.rs ? '<span class="subtag">' + t('subtag') + '</span>' : '')
      + (r.g === 2 ? '<span class="gplace" data-p="' + r.n + '"></span>' : '') + '</td>'
      + '<td class="num">' + gateCell(r.p[0], r.gates.indexOf(1) > -1) + '</td>'
      + '<td class="num">' + gateCell(r.p[1], r.gates.indexOf(2) > -1) + '</td>';
    tb.appendChild(tr);
  });
}

function rebuildSquads() {
  MID = ROSTER.filter(function (r) { return r.g === 2 }).map(function (r) { return [r.n, r.p[0]] });
  G1A = ROSTER.filter(function (r) { return r.g === 1 }).map(function (r) { return [r.n, r.p[0]] });
  G3 = ROSTER.filter(function (r) { return r.g === 3 }).map(function (r) { return r.n });
  P = {}; MID.forEach(function (m) { P[m[0]] = m[1] });
  PAIRS = [];
  STAGE_PAIRS = [];
}
rebuildSquads();
renderRoster();

/* ============ МЕТКИ КАРТЫ ============ */
var MARKS = [
  { x: 49.5, y: 45.5, icon: 'star', g: [2], t: 'Центральный резервуар', bld: 0, d: '' },
  { x: 37, y: 32, icon: 'flask', g: [2], ours: 1, bld: 3, t: 'Комплекс разработки · группа D', d: '' },
  { x: 62.7, y: 65.5, icon: 'cross', g: [2], ours: 1, bld: 1, t: 'Военный завод · группа B', d: '' },
  { x: 80.5, y: 71, icon: 'heli', g: [2], ours: 1, bld: 2, t: 'Заброшенная вертолетная площадка · группа C', d: '' },
  { x: 19.5, y: 24, icon: 'bolt', g: [2], ours: 1, bld: 4, t: 'Солнечная электростанция · группа E', d: '' },
  { x: 64, y: 19, icon: 'drop', g: [2], ours: 1, bld: 5, t: 'Водоочистительный центр · группа F', d: '' },
  { x: 34, y: 76.5, icon: 'drop', g: [2], ours: 1, bld: 5, t: 'Водоочистительный центр · группа F', d: '' },
  { x: 32.5, y: 13, icon: 'drop', g: [1, 2], t: 'Водоперерабатывающий завод', d: '' },
  { x: 75.5, y: 15.5, icon: 'drop', g: [1, 2], t: 'Водоперерабатывающий завод', d: '' },
  { x: 24.5, y: 82, icon: 'drop', g: [1], enemy: 1, t: 'Водоперерабатывающий завод · противник', d: '' },
  { x: 67, y: 84, icon: 'drop', g: [1], enemy: 1, t: 'Водоперерабатывающий завод · противник', d: '' },
  { x: 14, y: 55, icon: 'barrels', g: [3], g3: 1, dashed: 1, t: 'Бочки · группа 3', d: '' },
  { x: 47, y: 60, icon: 'barrels', g: [3], g3: 1, dashed: 1, t: 'Бочки · группа 3', d: '' },
  { x: 85, y: 40, icon: 'barrels', g: [3], g3: 1, dashed: 1, t: 'Бочки · группа 3', d: '' },
  { x: 52, y: 86, icon: 'barrels', g: [3], g3: 1, dashed: 1, t: 'Бочки · группа 3', d: '' }
];

var inner = document.getElementById('mapInner'),
  panel = document.getElementById('mapPanel'),
  sheet = document.getElementById('sheet'),
  sheetBody = document.getElementById('sheetBody'),
  scrim = document.getElementById('scrim'),
  isDesktop = function () { return window.matchMedia('(min-width:900px)').matches };

var BLDS = [
  { t: 'Центральный резервуар', n: 3, icon: 'star', prio: true, l: 'A' },
  { t: 'Военный завод', n: 3, icon: 'cross', prio: true, l: 'B' },
  { t: 'Вертолетная площадка', n: 3, icon: 'heli', prio: true, l: 'C' },
  { t: 'Комплекс разработки', n: 2, icon: 'flask', l: 'D' },
  { t: 'Солнечная электростанция', n: 2, icon: 'bolt', l: 'E' },
  { t: 'Водоочистительный центр', n: 2, icon: 'drop', l: 'F' }
];
var asState = [];
function autoAssign() {
  // 1) сортируем группу 2 по силе I отряда (null — в конец)
  var srt = MID.slice().sort(function (a, b) {
    var av = a[1] == null ? -1 : a[1];
    var bv = b[1] == null ? -1 : b[1];
    return bv - av;
  });

  var want = [3, 3, 3, 2, 2, 2]; // центр, завод, вертолётка, D, E, F
  var i = 0;
  asState = BLDS.map(function (b, bi) {
    var arr = srt.slice(i, i + want[bi]).map(function (m) { return m[0] });
    i += want[bi];
    return arr;
  });
}

var mkEls = [], bldMk = {};
function markT(m, i) { var M = (window.__I18N && __I18N[LANG].marks) || []; return M[i] || { t: m.t, d: m.d } }
function markHTML(m, i) {
  var T = markT(m, i);
  var html = '<div class="info-head">'
    + '<span class="info-icon" style="--mk:' + (m.enemy ? ENEMY : G[m.g[0]]) + '">' + ICONS[m.icon] + '</span>'
    + '<h3>' + T.t + '</h3></div>'
    + '<div class="info-groups">' + m.g.map(function (g) { return '<span class="ig g' + g + '">' + t('grp') + ' ' + g + '</span>' }).join('') + '</div>'
    + '<p class="info-text">' + T.d + '</p>';
  if (m.bld !== undefined) html += '<p class="info-text">' + t('mkStand') + ' <b>' + asState[m.bld].join(', ') + '</b></p>';
  if (m.g3) html += '<p class="info-text">' + t('mkShared') + ' <b>' + G3.join(', ') + '</b> — ' + t('mkSharedTail') + '</p>';
  return html;
}
MARKS.forEach(function (m, i) {
  var b = document.createElement('button');
  b.className = 'mk' + (m.dashed ? ' dashed' : '') + (m.ours ? ' ours' : '') + (m.g3 ? ' g3m' : '');
  b.style.left = m.x + '%'; b.style.top = m.y + '%';
  b.style.setProperty('--mk', m.enemy ? ENEMY : G[m.g[0]]);
  b.setAttribute('aria-label', markT(m, i).t);
  b.innerHTML = m.ours ? '<span class="ms">' + BLDS[m.bld].l + '</span>' : ICONS[m.icon];
  if (m.ours || m.g3) {
    b.innerHTML += '<span class="lbl"><b class="bt"></b><span class="nm"></span></span>';
  }
  b.dataset.g = m.g.join(',');
  b.addEventListener('click', function () {
    if (window.__panned) return;
    document.querySelectorAll('.mk.sel,.mk.open,.mk.hot').forEach(function (x) { x.classList.remove('sel', 'open', 'hot') });
    b.classList.add('sel', 'open');
    var html = markHTML(m, i);
    if (isDesktop()) { panel.innerHTML = html; }
    else { sheetBody.innerHTML = html; sheet.classList.add('open'); scrim.classList.add('on'); }
  });
  inner.appendChild(b);
  mkEls.push(b);
  if (m.bld !== undefined) bldMk[m.bld] = i;
});
function bldT(bi) { var B = (window.__I18N && __I18N[LANG].blds) || []; return B[bi] || BLDS[bi].t }
function updateMapLabels() {
  MARKS.forEach(function (m, i) {
    var el = mkEls[i]; if (!el) return;
    var bt = el.querySelector('.bt'), nm = el.querySelector('.nm');
    if (!bt) return;
    if (m.bld !== undefined) {
      bt.textContent = BLDS[m.bld].l + ' · ' + bldT(m.bld);
      nm.innerHTML = asState[m.bld].map(function (n) { return '<i>' + n + '</i>' }).join('');
    } else if (m.g3) {
      bt.textContent = t('mkBarrels');
      nm.innerHTML = G3.map(function (n) { return '<i>' + n + '</i>' }).join('');
    }
  });
}
function focusMark(bi) {
  var i = bldMk[bi]; if (i === undefined) return;
  closeSheet();
  document.querySelectorAll('.mk.sel,.mk.open,.mk.hot').forEach(function (x) { x.classList.remove('sel', 'open', 'hot') });
  var el = mkEls[i]; el.classList.add('open', 'hot');
  document.getElementById('map').scrollIntoView({ behavior: 'smooth' });
  setTimeout(function () { if (window.__mapCenter) window.__mapCenter(MARKS[i].x, MARKS[i].y) }, 350);
  setTimeout(function () { el.classList.remove('hot') }, 2800);
}
function closeSheet() {
  sheet.classList.remove('open'); scrim.classList.remove('on');
  document.querySelectorAll('.mk.sel,.mk.open,.mk.hot').forEach(function (x) { x.classList.remove('sel', 'open', 'hot') })
}
scrim.addEventListener('click', closeSheet);
document.getElementById('sheetClose').addEventListener('click', closeSheet);

/* ============ НАЗНАЧЕНИЕ ПО ТОЧКАМ ============ */
function renderBlds() {
  var g = document.getElementById('asGrid'); g.innerHTML = '';
  var place = {};
  BLDS.forEach(function (b, bi) {
    var names = asState[bi],
      sum = names.reduce(function (a, n) { return a + P[n] }, 0),
      card = document.createElement('div');
    names.forEach(function (n) { place[n] = b.l });
    card.className = 'bld' + (b.prio ? ' prio' : '');
    card.innerHTML = '<div class="bld-head">'
      + '<span class="bletter">' + b.l + '</span>'
      + '<span class="b-ico" style="--mk:#4a90c2">' + ICONS[b.icon] + '</span>'
      + '<b>' + bldT(bi) + '</b>'
      + '<span class="sum">' + t('power') + ' ' + sum + '</span>'
      + '<button class="copy-btn" type="button" title="' + t('copyBtn') + '" aria-label="' + t('copyBtn') + '">' + COPY_ICON + '</button>'
      + '</div>';
    var slots = document.createElement('div'); slots.className = 'slots';
    names.forEach(function (n) {
      var c = document.createElement('span'); c.className = 'pl';
      c.innerHTML = n + ' <small>' + P[n] + '</small>';
      slots.appendChild(c);
    });
    card.appendChild(slots);
    var bm = document.createElement('button'); bm.className = 'bmap'; bm.textContent = t('showMap');
    bm.addEventListener('click', function () { focusMark(bi) });
    card.appendChild(bm);
    var cb = card.querySelector('.copy-btn');
    cb.addEventListener('click', function () {
      copyText(t('grp') + ' ' + b.l + ': ' + names.join(', '), cb);
    });
    g.appendChild(card);
  });
  document.querySelectorAll('.gplace').forEach(function (el) {
    el.textContent = place[el.dataset.p] || '';
  });
  updateMapLabels();
}
autoAssign(); renderBlds();
var asR = document.getElementById('asReset'); if (asR) asR.addEventListener('click', function () { autoAssign(); renderBlds() });

/* помощники */
function renderPairs() {
  var pg = document.getElementById('pairGrid'); pg.innerHTML = '';
  G1A.forEach(function (s, i) {
    var d = document.createElement('div'); d.className = 'pair';
    d.innerHTML = '<div class="ph2">'
      + '<span class="stage-n">' + (i + 1) + '</span>'
      + '<b>' + roleT('Помощники') + ' ' + (i + 1) + '</b>'
      + '<span class="sum">' + t('power') + ' ' + s[1] + '</span>'
      + '<button class="copy-btn" type="button" title="' + t('copyBtn') + '" aria-label="' + t('copyBtn') + '">' + COPY_ICON + '</button>'
      + '</div>'
      + '<p class="who"><b>' + s[0] + '</b> (' + s[1] + ')</p>';
    var cb = d.querySelector('.copy-btn');
    cb.addEventListener('click', function () {
      copyText(roleT('Помощники') + ' ' + (i + 1) + ': ' + s[0], cb);
    });
    pg.appendChild(d);
  });
}
renderPairs();

/* ============ РЕЗЕРВ ============ */
function placeOf(name) {
  for (var i = 0; i < BLDS.length; i++)if (asState[i] && asState[i].indexOf(name) > -1) return BLDS[i].l;
  return null;
}

function computeResTargets() {
  var claimed = {};
  RES.forEach(function (res) { res._target = null });
  RES.forEach(function (res) {
    if (res.used || !res.target) return;
    var found = null;
    ROSTER.forEach(function (r) { if (r.n === res.target && !r.replaced && !r.isRes && !found) found = r });
    if (found) { res._target = found; claimed[found.n] = true }
  });
  RES.forEach(function (res) {
    if (res.used || res._target) return;
    var best = null, bd = 1e9;
    ROSTER.forEach(function (r) {
      if (r.replaced || r.isRes || claimed[r.n] || r.n === res.n) return;
      var d = Math.abs(r.p[0] - res.p[0]);
      if (d < bd) { bd = d; best = r }
    });
    if (best) { res._target = best; claimed[best.n] = true }
  });
}

function findMatch(res) { return res._target || null }

function doSub(i) {
  var res = RES[i];
  if (res.used || !res._target) return;
  var tgt = res._target;
  if (tgt.replaced || tgt.isRes) { computeResTargets(); renderRes(); return }
  asState.forEach(function (arr) { var k = arr.indexOf(tgt.n); if (k > -1) arr[k] = res.n });
  res.used = true; res.sub = tgt.n;
  tgt.replaced = tgt.n; tgt.prevP = tgt.p; tgt.n = res.n; tgt.p = res.p.slice(); tgt.isRes = true;
  rebuildSquads(); renderRoster(); renderBlds(); renderPairs(); renderRes();
}
function undoSub(i) {
  var res = RES[i]; if (!res.used) return;
  var tgt = null;
  ROSTER.forEach(function (r) { if (r.isRes && r.n === res.n && r.replaced === res.sub) tgt = r });
  if (!tgt) return;
  asState.forEach(function (arr) { var k = arr.indexOf(res.n); if (k > -1) arr[k] = tgt.replaced });
  tgt.n = tgt.replaced; tgt.p = tgt.prevP; tgt.replaced = null; tgt.prevP = null; tgt.isRes = false;
  res.used = false; res.sub = null;
  rebuildSquads(); renderRoster(); renderBlds(); renderPairs(); renderRes();
}
function renderRes() {
  var g = document.getElementById('resGrid'); if (!g) return;
  computeResTargets();
  g.innerHTML = '';
  RES.forEach(function (res, i) {
    var card = document.createElement('div');
    card.className = 'res-card' + (res.used ? ' done' : '');
    var html = '<div class="res-head"><b>' + res.n + '</b><span class="res-p">' + res.p.join(' · ') + '</span></div>';
    if (res.used) {
      html += '<div class="res-match">' + t('resOut1') + ' <b>' + res.sub + '</b> — ' + t('resOut2') + '</div>'
        + '<button class="res-btn undo">↩ ' + t('resUndo') + '</button>';
    } else {
      var m = findMatch(res);
      if (m) {
        var pl = m.g === 2 ? placeOf(m.n) : null;
        var label = res.target ? t('resMatchTarget') : t('resMatch');
        html += '<div class="res-match">' + label + ' <b>' + m.n + '</b> (' + m.p[0] + ') · ' + roleT(m.role) + (pl ? ', ' + t('grpL') + ' ' + pl : '') + '</div>'
          + '<button class="res-btn">' + t('resBtn') + ' ' + m.n + ' → ' + res.n + '</button>';
      } else html += '<div class="res-match">' + t('resNone') + '</div>';
    }
    card.innerHTML = html;
    var btn = card.querySelector('.res-btn');
    if (btn) btn.addEventListener('click', function () { res.used ? undoSub(i) : doSub(i) });
    g.appendChild(card);
  });
}
renderRes();

/* фильтр групп на карте */
document.getElementById('gfilters').addEventListener('click', function (e) {
  var btn = e.target.closest('.gf'); if (!btn) return;
  this.querySelectorAll('.gf').forEach(function (x) { x.classList.remove('act') });
  btn.classList.add('act');
  var g = btn.dataset.g;
  document.querySelectorAll('.mk').forEach(function (mk) {
    mk.classList.toggle('dim', g !== 'all' && mk.dataset.g.split(',').indexOf(g) === -1);
  });
});

/* ============ ДВИЖОК КАРТЫ (без изменений) ============ */
(function () {
  var view = document.getElementById('mapView'),
    W = 1200, H = 675,
    s = 1, tx = 0, ty = 0, minS = .15, maxS = 4,
    pts = new Map(), moved = false, pinchD = 0, pinchS = 1,
    lastTap = 0, lastX = 0, lastY = 0;

  function apply() {
    inner.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')';
    inner.style.setProperty('--zi', (1 / s).toFixed(3));
    inner.classList.toggle('zin', s >= 0.6);
  }
  function clamp() {
    var vw = view.clientWidth, vh = view.clientHeight;
    if (W * s <= vw) tx = (vw - W * s) / 2; else tx = Math.min(0, Math.max(vw - W * s, tx));
    if (H * s <= vh) ty = (vh - H * s) / 2; else ty = Math.min(0, Math.max(vh - H * s, ty));
  }
  function fit() {
    var vw = view.clientWidth;
    if (card.classList.contains('full')) {
      var vh = view.clientHeight;
      s = Math.min(vw / W, vh / H);
      tx = (vw - W * s) / 2; ty = (vh - H * s) / 2;
    } else {
      s = vw / W;
      view.style.height = Math.round(H * s) + 'px';
      tx = 0; ty = Math.round((view.clientHeight - H * s) / 2);
    }
    apply();
  }
  function zoomAt(cx, cy, f) {
    var ns = Math.min(maxS, Math.max(minS, s * f)), k = ns / s;
    tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; s = ns;
    clamp(); apply();
  }
  function center() { return [view.clientWidth / 2, view.clientHeight / 2] }
  window.__mapCenter = function (px, py) {
    var vw = view.clientWidth, vh = view.clientHeight;
    if (s < 1.05) s = 1.05;
    tx = vw / 2 - px / 100 * W * s; ty = vh / 2 - py / 100 * H * s;
    clamp(); apply();
  };

  var downMk = null;
  view.addEventListener('pointerdown', function (e) {
    view.setPointerCapture(e.pointerId);
    downMk = e.target.closest ? e.target.closest('.mk') : null;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    moved = false;
    if (pts.size === 2) {
      var a = [...pts.values()];
      pinchD = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
      pinchS = s;
    }
  });
  view.addEventListener('pointermove', function (e) {
    if (!pts.has(e.pointerId)) return;
    var prev = pts.get(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) {
      var dx = e.clientX - prev[0], dy = e.clientY - prev[1];
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      if (moved) { tx += dx; ty += dy; clamp(); apply(); }
    } else if (pts.size === 2) {
      moved = true;
      var a = [...pts.values()];
      var d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
      var rect = view.getBoundingClientRect();
      var cx = (a[0][0] + a[1][0]) / 2 - rect.left,
        cy = (a[0][1] + a[1][1]) / 2 - rect.top;
      if (pinchD > 0) {
        var ns = Math.min(maxS, Math.max(minS, pinchS * (d / pinchD))), k = ns / s;
        tx = cx - (cx - tx) * k; ty = (cy - (cy - ty) * k); s = ns;
        clamp(); apply();
      }
    }
  });
  function up(e) {
    if (pts.has(e.pointerId)) {
      pts.delete(e.pointerId);
      if (moved) { window.__panned = true; setTimeout(function () { window.__panned = false }, 60) }
      else if (pts.size === 0 && downMk) { downMk.click() }
      else if (pts.size === 0) {
        var now = Date.now(), rect = view.getBoundingClientRect();
        var x = e.clientX - rect.left, y = e.clientY - rect.top;
        if (now - lastTap < 320 && Math.hypot(x - lastX, y - lastY) < 40) {
          var c = center();
          zoomAt(s < 1 ? c[0] : x, s < 1 ? c[1] : y, 1.8);
          lastTap = 0;
          window.__panned = true; setTimeout(function () { window.__panned = false }, 90);
        } else { lastTap = now; lastX = x; lastY = y }
      }
    }
  }
  view.addEventListener('pointerup', up);
  view.addEventListener('pointercancel', up);
  view.addEventListener('wheel', function (e) {
    e.preventDefault();
    var rect = view.getBoundingClientRect();
    zoomAt(e.clientX - rect.left, e.clientY - rect.top, e.deltaY < 0 ? 1.15 : 0.87);
  }, { passive: false });

  document.getElementById('zoomIn').addEventListener('click', function () { var c = center(); zoomAt(c[0], c[1], 1.35) });
  document.getElementById('zoomOut').addEventListener('click', function () { var c = center(); zoomAt(c[0], c[1], 0.74) });
  document.getElementById('zoomFit').addEventListener('click', fit);
  var card = view.closest('.map-card');
  document.getElementById('zoomFull').addEventListener('click', function () {
    card.classList.toggle('full');
    document.body.style.overflow = card.classList.contains('full') ? 'hidden' : '';
    setTimeout(fit, 60);
  });

  var hint = document.getElementById('mapHint');
  view.addEventListener('pointerdown', function once() {
    if (hint) hint.style.opacity = '0', setTimeout(function () { hint.style.display = 'none' }, 400);
    view.removeEventListener('pointerdown', once);
  });

  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  fit();
})();

/* ============ ПОИСК + ФИЛЬТР (без изменений) ============ */
(function () {
  var q = document.getElementById('tblSearch'),
    btns = [].slice.call(document.querySelectorAll('.tbl-tools .flt')),
    g = 'all';
  function apply() {
    var needle = q.value.trim().toLowerCase(),
      rows = [].slice.call(document.querySelectorAll('#rosterTbl tbody tr'));
    rows.forEach(function (r) {
      var okG = (g === 'all' || r.dataset.g === g),
        okQ = !needle || r.querySelector('.name').textContent.toLowerCase().indexOf(needle) > -1;
      r.style.display = (okG && okQ) ? '' : 'none';
    });
  }
  q.addEventListener('input', apply);
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.classList.remove('act') });
      b.classList.add('act'); g = b.dataset.g; apply();
    });
  });
})();

/* ============ ТЕЛЕПОРТЫ (без изменений) ============ */
(function () {
  var steps = [].slice.call(document.querySelectorAll('#tlSteps .tl-step')),
    desc = document.getElementById('tlDesc');
  function cur() { var a = document.querySelector('#tlSteps .tl-step.act'); return a ? +a.dataset.t : 0 }
  window.__tlRefresh = function () { if (desc) desc.innerHTML = t('tl' + cur()) };
  steps.forEach(function (s) {
    s.addEventListener('click', function () {
      steps.forEach(function (x) { x.classList.remove('act') });
      s.classList.add('act');
      desc.innerHTML = t('tl' + s.dataset.t);
    });
  });
})();

/* ============ ЧЕК-ЛИСТ (без изменений) ============ */
(function () {
  var boxes = [].slice.call(document.querySelectorAll('#checkList input[type=checkbox]')),
    txt = document.getElementById('cpText'), bar = document.getElementById('cpBar');
  function upd() {
    var n = boxes.filter(function (b) { return b.checked }).length;
    txt.textContent = t('cpReady') + ' ' + n + ' / ' + boxes.length + (n === boxes.length ? t('cpDone') : '');
    bar.style.width = (n / boxes.length * 100) + '%';
    bar.style.background = n === boxes.length ? 'var(--g3)' : 'var(--terra)';
  }
  window.__cpUpd = upd;
  boxes.forEach(function (b) { b.addEventListener('change', upd) });
})();

/* ============ ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА ============ */
function applyI18n() {
  document.documentElement.lang = LANG;
  document.title = t('docTitle');
  var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t('docDesc'));
  document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')) });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')) });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-ph')) });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { var v = t(el.getAttribute('data-i18n-aria')); el.setAttribute('aria-label', v); el.setAttribute('title', v) });
  renderRoster(); renderBlds(); renderPairs(); renderRes();
  MARKS.forEach(function (m, i) { if (mkEls[i]) mkEls[i].setAttribute('aria-label', markT(m, i).t) });
  if (window.__tlRefresh) __tlRefresh();
  if (window.__cpUpd) __cpUpd();
  document.querySelectorAll('.lang-sw button').forEach(function (b) { b.classList.toggle('act', b.dataset.lang === LANG) });
}
function setLang(l) { if (l === LANG) return; LANG = l; try { localStorage.setItem('ts-lang', l) } catch (e) { } applyI18n() }
(function () {
  var sw = document.querySelector('.lang-sw'); if (!sw) return;
  sw.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]'); if (b) setLang(b.dataset.lang);
  });
})();
if (LANG !== 'ru') applyI18n(); else document.querySelectorAll('.lang-sw button').forEach(function (b) { b.classList.toggle('act', b.dataset.lang === 'ru') });