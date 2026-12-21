const GOAL = { k:1891, p:116, c:200, f:49, w:3000, s:10000 };
// [שם, קטגוריה, קובץ תמונה, צבע לאיור, קלוריות, חלבון, פחמימות, שומן] ל-100 גרם, ערכים משוערים
const LIST = [['חזה עוף','חלבון','chicken','#d9a066',165,31,0,4],['ביצים','חלבון','eggs','#ffd35c',143,13,1,10],['טונה במים','חלבון','tuna','#d8a7a0',116,26,0,1],['טופו','חלבון','tofu','#f1e7c6',144,15,3,9],['קוטג׳ 5%','חלב','cottage','#f7f3e8',95,11,4,5],['יוגורט חלבון','חלב','yogurt','#f3d7de',65,10,5,0],['אורז מבושל','פחמימות','rice','#f4efe2',130,3,28,0],['בטטה אפויה','פחמימות','potato','#e88a45',90,2,21,0],['לחם מלא','פחמימות','bread','#b98152',250,11,43,4],['שיבולת שועל','פחמימות','oats','#dcc08f',380,13,67,7],['גרנולה','פחמימות','granola','#c4964f',470,10,64,20],['בננה','פירות וירק','banana','#f5dc6b',89,1,23,0],['תות','פירות וירק','strawberry','#e4555f',32,1,8,0],['אוכמניות','פירות וירק','blueberry','#53649c',57,1,14,0],['פטל','פירות וירק','raspberry','#c73866',52,1,12,1],['סלט ירקות','פירות וירק','salad','#7fb662',25,1,5,0],['שקדים','שומן','almonds','#a96f45',579,21,22,50],['טחינה גולמית','שומן','tahini','#d8bd85',640,24,12,58],['שמן זית','שומן','oil','#b9b443',884,0,0,100]];
const FOODS = Object.fromEntries(LIST.map(f => [f[0], f.slice(4)]));
const PATHS = { today:'M3 11 12 3l9 8M5 10v10h14V10', food:'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 6-3 10h3', train:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12', bell:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', drop:'M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z', plus:'M12 5v14M5 12h14', x:'M6 6l12 12M18 6 6 18' };
const icon = n => `<svg class="ic" viewBox="0 0 24 24"><path d="${PATHS[n]}"/></svg>`;
const art = c => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#efe9f8"/><circle cx="50" cy="50" r="40" fill="#fff"/><g fill="${c}" stroke="#0002"><circle cx="40" cy="44" r="16"/><circle cx="62" cy="48" r="15"/><circle cx="48" cy="64" r="15"/></g></svg>`);
const pic = f => `<img src="images/food/${f[2]}.jpg" alt="${f[0]}" onerror="this.onerror=null; this.src=art('${f[3]}')">`;
let cat = 'הכל', sel = null;
const QUOTES = ['כל חזרה נחשבת', 'עקביות מנצחת שלמות', 'כוח נבנה בשקט', 'צעד קטן הוא עדיין צעד', 'גם מנוחה היא חלק מהאימון', 'את חזקה יותר ממה שנדמה לך'];
const $ = id => document.getElementById(id);
const today = () => new Date().toLocaleDateString('en-CA');
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
let data = JSON.parse(localStorage.getItem('noga') || '{}');
let tab = 0, items = [], photo = '', quote = 0, rest = 0;
const day = () => data[today()] ??= { w:0, s:0, meals:[], workout:[] };
const save = () => { try { localStorage.setItem('noga', JSON.stringify(data)); } catch { toast('אין מקום לשמור'); } };
const total = list => list.reduce((t, i) => { const v = FOODS[i.n]; ['k','p','c','f'].forEach((key, x) => t[key] += v[x] * i.g / 100); return t; }, { k:0, p:0, c:0, f:0 });
const eaten = () => total(day().meals.flatMap(m => m.items));
const bar = (name, v, goal) => `<div>${name}: ${Math.round(v)} / ${goal}</div><div class="bar"><i style="width:${Math.min(100, v / goal * 100)}%"></i></div>`;

function toast(text) {
  $('toast').textContent = text; $('toast').className = 'on';
  clearTimeout(toast.t); toast.t = setTimeout(() => $('toast').className = '', 3000);
}
function party(text) {
  toast(text);
  for (let i = 0; i < 25; i++) {
    const e = document.createElement('span');
    e.className = 'pop'; e.style.background = ['#8b6fc9','#ffb7d5','#9fd8ff'][i % 3];
    e.style.left = Math.random() * 100 + 'vw'; e.style.animationDelay = Math.random() + 's';
    document.body.append(e); setTimeout(() => e.remove(), 3200);
  }
}

function home() {
  const d = day(), t = eaten();
  return `<div class="slides">${[4,1,3,5,2].map((n, i) => `<img src="images/p${n}.jpg" alt="" style="animation-delay:${i * 4}s">`).join('')}</div>
  <div class="card hello" onclick="quote++; render()"><img src="images/noga.jpg" alt="נוגה"><div><h2>היי נוגה</h2>${QUOTES[quote % QUOTES.length]}</div></div>
  <div class="card"><div class="ring" style="--p:${Math.min(100, t.k / GOAL.k * 100)}"><div><b>${Math.round(t.k)}</b><small>מתוך ${GOAL.k}</small></div></div>
    ${bar('חלבון', t.p, GOAL.p)}${bar('פחמימות', t.c, GOAL.c)}${bar('שומן', t.f, GOAL.f)}</div>
  <div class="card"><h3>מים: ${d.w / 1000} מתוך 3 ליטר</h3><div class="cups">${Array.from({ length:12 }, (_, i) => `<button class="${d.w > i * 250 ? 'full' : ''}" onclick="water(${(i + 1) * 250})" aria-label="כוס ${i + 1}">${icon('drop')}</button>`).join('')}</div></div>
  <div class="card"><h3>צעדים: <span id="sv">${d.s}</span></h3><input type="range" max="20000" step="250" value="${d.s}" oninput="$('sv').textContent=this.value" onchange="steps(+this.value)">${bar('יעד', d.s, GOAL.s)}</div>
  <div class="row"><button onclick="remindOn()">${icon('bell')} הפעלת תזכורות</button></div>`;
}
function water(ml) {
  const d = day(), before = d.w;
  d.w = d.w === ml ? ml - 250 : ml; save(); render();
  if (before < GOAL.w && d.w >= GOAL.w) party('3 ליטר! כל הכבוד');
}
function steps(n) {
  const d = day(), before = d.s; d.s = n; save(); render();
  if (before < GOAL.s && n >= GOAL.s) party('הגעת ליעד הצעדים!');
}

function food() {
  const t = total(items), shown = LIST.filter(f => cat === 'הכל' || f[1] === cat);
  return `<h2>הסופר של נוגה</h2><div class="chips">${['הכל','חלבון','חלב','פחמימות','פירות וירק','שומן'].map(c => `<button class="${c === cat ? 'on' : ''}" onclick="cat='${c}'; render()">${c}</button>`).join('')}</div>
  <div class="grid">${shown.map((f, i) => `<button class="item" style="--i:${i}" onclick="openFood(${LIST.indexOf(f)})">${pic(f)}<b>${f[0]}</b><small>${f[4]} קל׳ ל-100 ג׳</small><small>חלבון ${f[5]} · פחמ׳ ${f[6]} · שומן ${f[7]}</small></button>`).join('')}</div>
  <div class="card"><h3>הצלחת שלי</h3>${items.map((i, x) => `<div class="line"><span>${i.n}, ${i.g} ג׳</span><button aria-label="הסרה" onclick="items.splice(${x},1); render()">${icon('x')}</button></div>`).join('') || 'בחרי מוצר מהמדף'}
    <p>${Math.round(t.k)} קלוריות, ${Math.round(t.p)} ג׳ חלבון</p><label>צילום הארוחה <input type="file" accept="image/*" onchange="addPhoto(this.files[0])"></label><div class="row"><button class="main" onclick="saveMeal()">שמירת ארוחה</button></div></div>
  ${day().meals.map((m, x) => `<div class="card">${m.photo ? `<img class="thumb" src="${m.photo}" alt="">` : ''}${m.items.map(i => `${i.n} ${i.g} ג׳`).join(', ')}<div class="row"><button onclick="editMeal(${x})">עריכה</button></div></div>`).join('')}`;
}
function openFood(n) {
  sel = LIST[n];
  $('sheet').innerHTML = `<div class="panel">${pic(sel)}<h2>${sel[0]}</h2><input id="fg" type="range" min="5" max="400" step="5" value="100" oninput="live()"><p id="lv"></p><div class="row"><button class="main" onclick="addItem()">${icon('plus')} הוספה לצלחת</button><button onclick="closeSheet()">סגירה</button></div></div>`;
  $('sheet').className = 'on'; live();
}
function live() {
  const g = +$('fg').value, v = total([{ n:sel[0], g }]);
  $('lv').textContent = `${g} גרם: ${Math.round(v.k)} קלוריות, חלבון ${v.p.toFixed(1)}, פחמימות ${v.c.toFixed(1)}, שומן ${v.f.toFixed(1)}`;
}
const closeSheet = () => $('sheet').className = '';
function addItem() { items.push({ n:sel[0], g:+$('fg').value }); closeSheet(); render(); toast('נוסף לצלחת'); }
async function addPhoto(file) {
  if (!file) return;
  const img = await createImageBitmap(file), c = document.createElement('canvas');
  c.width = 160; c.height = 160 * img.height / img.width;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  photo = c.toDataURL('image/jpeg', .7); toast('התמונה צורפה');
}
function saveMeal() {
  if (!items.length) return toast('קודם מוסיפים מרכיב');
  day().meals.push({ items, photo }); items = []; photo = ''; save(); render(); party('הארוחה נשמרה');
}
function editMeal(x) { const [m] = day().meals.splice(x, 1); items = m.items; photo = m.photo; save(); render(); }

function train() {
  const list = day().workout, sets = list.reduce((a, e) => a + e.s, 0);
  const effort = list.reduce((a, e) => a + e.e * e.s, 0) / (sets || 1);
  const level = effort >= 8 && sets >= 12 ? 'גבוהה' : effort >= 6 && sets >= 8 ? 'בינונית' : 'קלה';
  return `<div class="card"><h2>האימון של היום</h2>
    <div class="row"><input id="en" placeholder="שם התרגיל"></div>
    <div class="row"><input id="es" type="number" placeholder="סטים"><input id="er" type="number" placeholder="חזרות"><input id="ek" type="number" placeholder="ק״ג"></div>
    <p>מאמץ: <b id="ev">7</b> מתוך 10</p><input id="ee" type="range" min="1" max="10" value="7" oninput="$('ev').textContent=this.value">
    <button onclick="addEx()">הוספת תרגיל</button></div>
  ${list.map((e, x) => `<div class="card">${esc(e.n)}: ${e.s}×${e.r}, ${e.k} ק״ג <button onclick="day().workout.splice(${x},1); save(); render()">${icon('x')}</button></div>`).join('')}
  ${sets ? `<div class="card"><h3>עצימות ${level}</h3>${sets} סטים</div>` : ''}
  <div class="card"><h3>טיימר מנוחה: <span id="rt">${rest}</span></h3><div class="row">${[60, 90, 120].map(s => `<button onclick="rest=${s}">${s} שניות</button>`).join('')}</div></div>`;
}
function addEx() {
  const e = { n:$('en').value.trim(), s:+$('es').value, r:+$('er').value, k:+$('ek').value, e:+$('ee').value };
  if (!e.n || !e.s || !e.r) return toast('חסרים שם, סטים או חזרות');
  day().workout.push(e); save(); render();
}

let shownTab = -1;
function render() {
  $('screen').className = tab === shownTab ? '' : 'enter'; shownTab = tab;
  $('screen').innerHTML = [home, food, train][tab]();
  $('nav').innerHTML = [['היום','today'],['תזונה','food'],['אימון','train']].map(([n, k], i) => `<button class="${i === tab ? 'on' : ''}" onclick="tab=${i}; render()">${icon(k)}<br>${n}</button>`).join('');
}
async function remindOn() {
  if (!('Notification' in window)) return toast('הדפדפן לא תומך בהתראות');
  toast(await Notification.requestPermission() === 'granted' ? 'תזכורות פעילות כשהאפליקציה פתוחה' : 'ההתראות חסומות בדפדפן');
}
function remind() {
  const d = day(), text = d.w < GOAL.w ? 'זמן לשתות מים' : d.s < GOAL.s ? 'עוד קצת צעדים' : '';
  if (!text) return;
  toast(text);
  if (window.Notification?.permission === 'granted') new Notification('Noga’s fitness', { body:text });
}
setInterval(remind, 60 * 60 * 1000);
setInterval(() => { if (rest > 0) { rest--; if ($('rt')) $('rt').textContent = rest; if (!rest) party('חוזרים לסט!'); } }, 1000);
$('splash').onclick = () => $('splash').classList.add('out');
render();
