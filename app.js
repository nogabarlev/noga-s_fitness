const GOAL = { k:1891, p:116, c:200, f:49, w:3000, s:10000 };
// [שם, קטגוריה, שם באנגלית או כתובת תמונה, קלוריות, חלבון, פחמימות, שומן] ל-100 גרם, ערכים משוערים
const LIST = [["חזה עוף","חלבון","Chicken Breast",165,31,0,4],["פרגית","חלבון","Chicken Thighs",209,26,0,11],["חזה הודו","חלבון","Turkey",135,29,0,2],["בקר טחון","חלבון","Minced Beef",250,26,0,15],["סטייק","חלבון","Sirloin steak",206,30,0,9],["סלמון","חלבון","Salmon",208,20,0,13],["טונה במים","חלבון","Tuna",116,26,0,1],["דניס","חלבון","Sea Bass",97,18,0,2],["ביצים","חלבון","Eggs",143,13,1,10],["חלבון ביצה","חלבון","Egg White",52,11,1,0],["טופו","חלבון","Tofu",144,15,3,9],["עדשים מבושלות","חלבון","Lentils",116,9,20,0],["חומוס מבושל","חלבון","Chickpeas",164,9,27,3],["שעועית","חלבון","Kidney Beans",127,9,23,1],["קוטג׳ 5%","חלב","Cottage Cheese",95,11,4,5],["יוגורט חלבון","חלב","Yogurt",65,10,5,0],["יוגורט יווני","חלב","Greek Yogurt",97,9,4,5],["חלב 3%","חלב","Milk",60,3,5,3],["חלב שקדים","חלב","Almond Milk",17,1,1,1],["פטה","חלב","Feta",264,14,4,21],["מוצרלה","חלב","Mozzarella",280,28,3,17],["צהובה","חלב","Cheddar Cheese",350,25,2,27],["פרמזן","חלב","Parmesan",431,38,4,29],["שמנת","חלב","Cream",195,3,4,19],["אורז מבושל","פחמימות","Rice",130,3,28,0],["פסטה מבושלת","פחמימות","Spaghetti",158,6,31,1],["קינואה","פחמימות","Quinoa",120,4,21,2],["קוסקוס","פחמימות","Couscous",112,4,23,0],["בורגול","פחמימות","Bulgur Wheat",83,3,19,0],["בטטה אפויה","פחמימות","Sweet Potatoes",90,2,21,0],["תפוח אדמה","פחמימות","Potatoes",87,2,20,0],["לחם מלא","פחמימות","Bread",250,11,43,4],["פיתה","פחמימות","Pitta Bread",275,9,56,1],["טורטייה","פחמימות","Tortillas",310,8,52,8],["שיבולת שועל","פחמימות","Oats",380,13,67,7],["גרנולה","פחמימות","Granola",470,10,64,20],["תירס","פחמימות","Sweetcorn",86,3,19,1],["בננה","פירות","Banana",89,1,23,0],["תפוח","פירות","Apple",52,0,14,0],["תות","פירות","Strawberries",32,1,8,0],["אוכמניות","פירות","Blueberries",57,1,14,0],["פטל","פירות","Raspberries",52,1,12,1],["תפוז","פירות","Orange",47,1,12,0],["אבטיח","פירות","Watermelon",30,1,8,0],["ענבים","פירות","Grapes",69,1,18,0],["מנגו","פירות","Mango",60,1,15,0],["אננס","פירות","Pineapple",50,1,13,0],["אפרסק","פירות","Peaches",39,1,10,0],["אגס","פירות","Pears",57,0,15,0],["קיווי","פירות","Kiwi",61,1,15,1],["תמרים","פירות","Dates",282,2,75,0],["מלפפון","ירקות","Cucumber",15,1,4,0],["עגבנייה","ירקות","Tomatoes",18,1,4,0],["פלפל","ירקות","Red Pepper",31,1,6,0],["גזר","ירקות","Carrots",41,1,10,0],["חסה","ירקות","Lettuce",15,1,3,0],["ברוקולי","ירקות","Broccoli",34,3,7,0],["כרובית","ירקות","Cauliflower",25,2,5,0],["תרד","ירקות","Spinach",23,3,4,0],["בצל","ירקות","Onion",40,1,9,0],["קישוא","ירקות","Courgettes",17,1,3,0],["חציל","ירקות","Aubergine",25,1,6,0],["פטריות","ירקות","Mushrooms",22,3,3,0],["אבוקדו","שומן","Avocado",160,2,9,15],["שקדים","שומן","Almonds",579,21,22,50],["אגוזי מלך","שומן","Walnuts",654,15,14,65],["קשיו","שומן","Cashew Nuts",553,18,30,44],["חמאת בוטנים","שומן","Peanut Butter",588,25,20,50],["טחינה גולמית","שומן","Tahini",640,24,12,58],["שמן זית","שומן","Olive Oil",884,0,0,100],["חמאה","שומן","Butter",717,1,0,81],["זיתים","שומן","Black Olives",145,1,4,15],["שוקולד מריר","מתוקים","Dark Chocolate",546,5,61,31],["דבש","מתוקים","Honey",304,0,82,0],["ריבה","מתוקים","Jam",250,0,62,0],["ביסקוויט","מתוקים","Biscuits",480,7,65,21],["גלידה","מתוקים","Ice Cream",207,4,24,11]];
const LOCAL = {"Strawberries": "strawberry", "Blueberries": "blueberry", "Raspberries": "raspberry", "Banana": "banana", "Granola": "granola", "Yogurt": "yogurt", "Almonds": "almonds", "Oats": "oats"};
const EX = [["רגליים","היפ טראסט","","Barbell Hip Thrust"],["רגליים","לחיצת רגליים","","Leg Press"],["רגליים","כפיפת ברכיים בשכיבה","","Lying Leg Curls"],["רגליים","סקוואט","","Barbell Squat"],["רגליים","דדליפט רומני","","Romanian Deadlift"],["רגליים","לאנג׳ בולגרי","","Split Squat with Dumbbells"],["רגליים","סטפ אפ","","Dumbbell Step Ups"],["רגליים","קיק בק","","One-Legged Cable Kickback"],["רגליים","פשיטת ברך בישיבה","","Leg Extensions"],["רגליים","מרחיקים","","Thigh Abductor"],["גב","פולי עליון","pulldown","Wide-Grip Lat Pulldown"],["גב","חתירה בכבל","row","Seated Cable Rows"],["גב","חתירה עם מוט","bentrow","Bent Over Barbell Row"],["גב","חתירה ביד אחת","bentrow","One-Arm Dumbbell Row"],["גב","מתח","pullup","Pullups"],["גב","פייס פול","facepull","Face Pull"],["גב","פשיטות גו","backext","Hyperextensions Back Extensions"],["בטן","פלאנק","plank","Plank"],["בטן","כפיפות בטן","crunch","Crunches"],["בטן","כפיפות בטן בכבל","crunch","Cable Crunch"],["בטן","הרמות רגליים בתלייה","legraise","Hanging Leg Raise"],["בטן","טוויסט רוסי","twist","Russian Twist"],["פלג עליון","לחיצת כתפיים","press","Dumbbell Shoulder Press"],["פלג עליון","הרחקות לצדדים","raise","Side Lateral Raise"],["פלג עליון","כפיפת מרפקים","curl","Dumbbell Bicep Curl"],["פלג עליון","פשיטת מרפקים בכבל","pushdown","Triceps Pushdown"],["פלג עליון","לחיצת חזה","bench","Dumbbell Bench Press"],["פלג עליון","שכיבות סמיכה","pushup","Pushups"]];
const FOODS = Object.fromEntries(LIST.map(f => [f[0], f.slice(3)]));
const PATHS = { cart:'M3 4h2l2.5 11h10L20 7H6M9 20h.1M17 20h.1', today:'M3 11 12 3l9 8M5 10v10h14V10', food:'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 6-3 10h3', train:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12', bell:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', drop:'M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z', plus:'M12 5v14M5 12h14', x:'M6 6l12 12M18 6 6 18' };
const icon = n => `<svg class="ic" viewBox="0 0 24 24"><path d="${PATHS[n]}"/></svg>`;
const art = () => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#e9e0f8"/><circle cx="50" cy="50" r="28" fill="#fff"/></svg>');
const src = f => !f[2] ? art() : /^(https:|data:)/.test(f[2]) ? f[2] : LOCAL[f[2]] ? `images/food/${LOCAL[f[2]]}.jpg` : `https://www.themealdb.com/images/ingredients/${encodeURIComponent(f[2])}-Small.png`;
const pic = f => `<img loading="lazy" src="${src(f)}" alt="${f[0]}" onerror="this.onerror=null; this.src=art()">`;
let view = 'סופר', query = '', exCat = 'רגליים', exSel = null;
let cat = 'הכל', sel = null;
const QUOTES = ['את חזקה יותר מאתמול', 'כל חזרה מקרבת אותך', 'עקביות מנצחת שלמות', 'הגוף שלך מסוגל ליותר ממה שנדמה לך', 'גם צעד קטן הוא התקדמות', 'גם מנוחה היא חלק מהאימון', 'את עושה את זה בשביל עצמך'];
const daily = () => QUOTES[Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000) % QUOTES.length];
const $ = id => document.getElementById(id);
const today = () => new Date().toLocaleDateString('en-CA');
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
let data = JSON.parse(localStorage.getItem('noga') || '{}');
let tab = 0, items = [], photo = '', quote = 0, rest = 0;
const day = () => data[today()] ??= { w:0, s:0, meals:[], workout:[] };
const TREIF = /שרימפ|חזיר|קלמארי|תמנון|סרטן|צדפ|לובסטר|פירות ים|pork|bacon|\bham\b|shrimp|prawn|crab|lobster|squid|octopus|mussel|oyster|prosciutto/i;
(data.ex ||= []).forEach(x => EX.push(x));
data.custom = (data.custom || []).filter(f => !TREIF.test(f[0]));
(data.custom).forEach(f => { LIST.push(f); FOODS[f[0]] = f.slice(3); });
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
  return `<div class="slides">${[4,1,3,5,2].map((n, i) => `<img src="images/p${n}.jpg" alt="" style="animation-delay:${i * 4 - (Date.now() / 1000) % 20 - 20}s">`).join('')}</div>
  <div class="card hello"><img src="images/noga.jpg" alt="נוגה"><div><h2>היי נוגה</h2><small>${icon('bell')} אל תשכחי!</small><div class="quote">${daily()}</div></div></div>
  <div class="card"><div class="ring" style="--p:${Math.min(100, t.k / GOAL.k * 100)}"><div><b>${Math.round(t.k)}</b><small>מתוך ${GOAL.k}</small></div></div>
    ${bar('חלבון', t.p, GOAL.p)}${bar('פחמימות', t.c, GOAL.c)}${bar('שומן', t.f, GOAL.f)}</div>
  ${diary()}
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
  const t = total(items), shown = LIST.filter(f => (cat === 'הכל' || f[1] === cat) && f[0].includes(query));
  const tabs = `<div class="chips">${['סופר','מתכונים'].map(v => `<button class="${v === view ? 'on' : ''}" onclick="view='${v}'; render()">${v}</button>`).join('')}</div>`;
  if (view === 'מתכונים') return tabs + recipes();
  return tabs + `<button id="cart" onclick="openCart()" aria-label="העגלה שלי">${icon('cart')}<b>${items.length}</b></button><div class="card"><h3>הקלדה ידנית</h3><div class="row"><input id="mn" list="all" placeholder="מה אכלת?"><input id="mg" type="number" min="1" placeholder="גרם"></div>
  <datalist id="all">${LIST.map(f => `<option value="${f[0]}">`).join('')}</datalist>
  <details><summary>מוצר שלא ברשימה? ערכים ל-100 גרם</summary><div class="row">${[['mk','קלוריות'],['mp','חלבון'],['mc','פחמימות'],['mf','שומן']].map(([id, label]) => `<input id="${id}" type="number" min="0" placeholder="${label}">`).join('')}</div></details>
  <div class="row"><button class="main" onclick="typed()">${icon('plus')} הוספה לעגלה</button></div></div><h2>הסופר של נוגה</h2><div class="row"><input id="q" placeholder="חיפוש מוצר" value="${esc(query)}" onchange="query=this.value.trim(); render()"><button onclick="online()">חיפוש ברשת</button></div><div class="chips">${['הכל','חלבון','חלב','פחמימות','פירות','ירקות','שומן','מתוקים','מהרשת','שלי'].map(c => `<button class="${c === cat ? 'on' : ''}" onclick="cat='${c}'; render()">${c}</button>`).join('')}</div>
  <div class="grid">${shown.map((f, i) => `<button class="item" style="--i:${i}" onclick="openFood(${LIST.indexOf(f)})">${pic(f)}<b>${f[0]}</b><small>${Math.round(f[3])} קל׳ ל-100 ג׳</small><small>חלבון ${Math.round(f[4])} · פחמ׳ ${Math.round(f[5])} · שומן ${Math.round(f[6])}</small></button>`).join('')}</div>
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
function addItem() {
  const img = $('sheet').querySelector('img'), from = img.getBoundingClientRect(), fly = img.cloneNode();
  items.push({ n:sel[0], g:+$('fg').value }); closeSheet(); render();
  const to = $('cart').getBoundingClientRect();
  fly.className = 'fly'; Object.assign(fly.style, { left:from.left + 'px', top:from.top + 'px', width:from.width + 'px', height:from.height + 'px' });
  document.body.append(fly);
  fly.animate([{}, { left:to.left + 'px', top:to.top + 'px', width:'30px', height:'30px', rotate:'360deg' }], { duration:800, easing:'cubic-bezier(.5,-.3,.6,1)' }).onfinish = () => {
    fly.remove(); $('cart')?.animate([{ scale:1 }, { scale:1.35, rotate:'-12deg' }, { scale:1 }], 450);
  };
}
function typed() {
  const name = clean($('mn').value), g = +$('mg').value;
  if (!name || !(g > 0)) return toast('צריך שם וכמות בגרמים');
  if (!FOODS[name]) {
    if ($('mk').value === '') return toast('המוצר לא ברשימה, פתחי והזיני ערכים ל-100 גרם');
    const f = [name, 'שלי', '', ...['mk','mp','mc','mf'].map(id => +$(id).value || 0)];
    LIST.push(f); data.custom.push(f); FOODS[name] = f.slice(3); save();
  }
  items.push({ n:name, g }); render(); toast('נוסף לעגלה');
}
function openCart() {
  const t = total(items);
  slot ||= nextSlot();
  $('sheet').innerHTML = `<div class="panel"><div class="drive">${icon('cart')}</div><h2>העגלה שלי</h2>
    ${items.map((i, x) => `<div class="line">${pic(LIST.find(f => f[0] === i.n))}<span>${i.n}</span><input type="number" min="0" value="${i.g}" aria-label="גרם" onchange="items[${x}].g=+this.value; openCart()"><button aria-label="הסרה" onclick="items.splice(${x},1); render(); openCart()">${icon('x')}</button></div>`).join('') || '<p>העגלה ריקה</p>'}
    <div class="sum">${[['קלוריות',t.k],['חלבון',t.p],['פחמימות',t.c],['שומן',t.f]].map(([n,v]) => `<div><b>${Math.round(v)}</b>${n}</div>`).join('')}</div>
    <label>לאיזו ארוחה? <select onchange="slot=this.value">${data.slots.map(s => `<option ${s.n === slot ? 'selected' : ''}>${s.n}</option>`).join('')}</select></label>
    <div class="row"><button class="main" onclick="saveMeal()">סיימתי, שמירת ארוחה</button><button onclick="closeSheet()">להמשיך בקניות</button></div>
    <h3>שמירה כמתכון שלי</h3><div class="row"><input id="rn" placeholder="שם המתכון"></div><div class="row"><input id="rh" placeholder="אופן ההכנה"><button onclick="addRecipe()">שמירת מתכון</button></div></div>`;
  $('sheet').className = 'on';
}
data.slots ||= [['ארוחת בוקר','08:00'],['ארוחת צהריים','13:00'],['ארוחת ביניים','16:30'],['ארוחת ערב','20:00']].map(([n, t]) => ({ n, t }));
data.exImg ||= {};
let slot = '';
function diary() {
  const meals = day().meals, names = data.slots.map(s => s.n), extra = meals.filter(m => !names.includes(m.name));
  const rows = list => list.map(m => { const t = total(m.items); return `<p>${m.items.map(i => `${i.n} ${i.g} ג׳`).join(', ')}<br><small>${Math.round(t.k)} קלוריות, ${Math.round(t.p)} ג׳ חלבון</small></p>`; }).join('');
  return `<div class="card"><h3>הארוחות שלי היום</h3>${[...data.slots].sort((a, b) => a.t.localeCompare(b.t)).map(s => {
    const i = data.slots.indexOf(s), mine = meals.filter(m => m.name === s.n);
    return `<div class="slot ${mine.length ? 'done' : ''}"><div class="line"><input type="time" value="${s.t}" aria-label="שעה" onchange="data.slots[${i}].t=this.value; save(); render()"><span>${s.n}</span><button aria-label="הוספה" onclick="slot=data.slots[${i}].n; view='סופר'; tab=1; render()">${icon('plus')}</button></div>${rows(mine)}</div>`;
  }).join('')}${extra.length ? '<b>נוספו היום</b>' + rows(extra) : ''}
  <div class="row"><input id="sn" placeholder="שם ארוחה"><input id="stm" type="time" value="11:00"><button onclick="addSlot()">הוספת ארוחה קבועה</button></div></div>`;
}
function addSlot() {
  const n = clean($('sn').value), t = $('stm').value;
  if (!n || !t || data.slots.some(s => s.n === n)) return toast('צריך שם חדש ושעה');
  data.slots.push({ n, t }); save(); render();
}
function mealDue() {
  const now = new Date().toTimeString().slice(0, 5), s = data.slots.find(s => s.t === now && !day().meals.some(m => m.name === s.n));
  if (!s) return;
  toast('הגיע הזמן ל' + s.n);
  if (window.Notification?.permission === 'granted') new Notification('Noga’s fitness', { body:'הגיע הזמן ל' + s.n });
}
setInterval(mealDue, 60000);
async function swapImg(files) {
  if (!files.length) return;
  const out = [];
  for (const file of [...files].slice(0, 2)) {
    const img = await createImageBitmap(file), c = document.createElement('canvas');
    c.width = 400; c.height = 400 * img.height / img.width;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    out.push(c.toDataURL('image/jpeg', .7));
  }
  data.exImg[exSel[1]] = out; save(); closeSheet(); render(); toast('התמונה עודכנה');
}
const nextSlot = () => { const now = new Date().toTimeString().slice(0, 5), s = [...data.slots].sort((a, b) => a.t.localeCompare(b.t)); return (s.filter(x => x.t <= now).pop() || s[0]).n; };
const clean = s => s.replace(/[<>"'&]/g, '').trim();
const RECIPES = [
  ['שיבולת שועל לילה', 'לערבב בצנצנת ולהשאיר במקרר ללילה.', [['שיבולת שועל',50],['יוגורט חלבון',150],['בננה',80],['תות',80]]],
  ['שקשוקה', 'לבשל עגבניות, פלפל ובצל, לשבור ביצים ולכסות 6 דקות.', [['ביצים',110],['עגבנייה',250],['פלפל',80],['בצל',50],['שמן זית',5]]],
  ['קערת סלמון וקינואה', 'לאפות את הסלמון 12 דקות ב-200 מעלות ולהגיש עם השאר.', [['סלמון',120],['קינואה',150],['מלפפון',100],['אבוקדו',50]]],
  ['עוף ובטטה בתנור', 'לתבל ולאפות 30 דקות ב-200 מעלות.', [['חזה עוף',150],['בטטה אפויה',200],['ברוקולי',100],['שמן זית',7]]],
  ['סלט טונה ועדשים', 'לקצוץ, לערבב ולתבל בלימון.', [['טונה במים',100],['עדשים מבושלות',100],['עגבנייה',100],['מלפפון',100],['שמן זית',7]]],
  ['פרפה יוגורט', 'לסדר בשכבות בכוס.', [['יוגורט יווני',200],['גרנולה',30],['אוכמניות',60],['דבש',10]]]
];
const allRecipes = () => [...RECIPES, ...(data.recipes ||= [])];
function recipes() {
  return `<h2>מתכונים בריאים</h2><p>ליצירת מתכון משלך: ממלאים עגלה בסופר ושומרים אותה כמתכון.</p>` + allRecipes().map(([n, how, parts], x) => {
    const list = parts.map(([n, g]) => ({ n, g })), t = total(list);
    return `<div class="card"><div class="strip">${list.map(i => pic(LIST.find(f => f[0] === i.n))).join('')}</div><h3>${n}</h3><small>${Math.round(t.k)} קלוריות, ${Math.round(t.p)} ג׳ חלבון</small><p>${list.map(i => `${i.n} ${i.g} ג׳`).join(', ')}</p><p>${how}</p><button class="main" onclick="cook(${x})">${icon('cart')} לעגלה</button></div>`;
  }).join('');
}
function cook(x) { items.push(...allRecipes()[x][2].map(([n, g]) => ({ n, g }))); view = 'סופר'; render(); openCart(); }
function addRecipe() {
  const n = clean($('rn').value);
  if (!n || !items.length) return toast('צריך שם ומוצרים בעגלה');
  (data.recipes ||= []).push([n, clean($('rh').value), items.map(i => [i.n, i.g])]); save(); toast('המתכון נשמר');
}
function saveMeal() {
  if (!items.length) return toast('קודם מוסיפים מרכיב');
  day().meals.push({ name: slot || nextSlot(), items, photo }); slot = ''; items = []; photo = ''; closeSheet(); save(); render(); party('הארוחה נשמרה');
}
function editMeal(x) { const [m] = day().meals.splice(x, 1); items = m.items; slot = m.name || ''; photo = m.photo; save(); render(); }

async function online() {
  const q = $('q').value.trim();
  if (!q) return toast('כתבי שם של מוצר');
  toast('מחפשת...');
  try {
    const r = await (await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=30&fields=product_name,image_front_small_url,nutriments`)).json();
    let added = 0;
    for (const p of r.products) {
      const n = (p.product_name || '').replace(/[<>"'`&\\]/g, '').trim(), img = p.image_front_small_url || '', u = p.nutriments || {};
      if (!n || TREIF.test(n) || FOODS[n] || !/^https:\/\/[^"'<> ]+$/.test(img) || u['energy-kcal_100g'] == null) continue;
      const f = [n, 'מהרשת', img, ...['energy-kcal_100g','proteins_100g','carbohydrates_100g','fat_100g'].map(k => Math.round(+u[k] || 0))];
      LIST.push(f); data.custom.push(f); FOODS[n] = f.slice(3); added++;
    }
    save(); query = ''; cat = 'מהרשת'; render(); toast(added ? `נוספו ${added} מוצרים` : 'לא נמצאו מוצרים חדשים');
  } catch { toast('החיפוש נכשל, נסי שוב בעוד רגע'); }
}
const move = x => data.exImg?.[x[1]] ? `<span class="move">${data.exImg[x[1]].map(u => `<img src="${u}" alt="">`).join('')}</span>` : x[4] ? `<img class="own" src="${x[4]}" alt="">` : x[3] ? `<span class="move">${[0,1].map(n => `<img loading="lazy" src="images/ex/${x[3].replace(/ /g, '_')}_${n}.jpg" alt="">`).join('')}</span>` : `<span class="fig">${icon('train')}</span>`;
let exPhoto = '';
async function pickExPhoto(file) {
  if (!file) return;
  const img = await createImageBitmap(file), c = document.createElement('canvas');
  c.width = 400; c.height = 400 * img.height / img.width;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  exPhoto = c.toDataURL('image/jpeg', .7); toast('התמונה צורפה');
}
function newEx() {
  const name = $('nx').value.replace(/[<>"'&]/g, '').trim();
  if (!name) return toast('כתבי שם לתרגיל');
  const x = [exCat, name, '', '', exPhoto];
  data.ex.push(x); EX.push(x); exPhoto = ''; save(); render(); toast('התרגיל נוסף');
}
function train() {
  const list = day().workout, sets = list.reduce((a, e) => a + e.s, 0);
  const effort = list.reduce((a, e) => a + e.e * e.s, 0) / (sets || 1);
  const level = effort >= 8 && sets >= 12 ? 'גבוהה' : effort >= 6 && sets >= 8 ? 'בינונית' : 'קלה';
  return `<h2>בחרי תרגיל</h2><div class="chips">${['רגליים','גב','בטן','פלג עליון'].map(c => `<button class="${c === exCat ? 'on' : ''}" onclick="exCat='${c}'; render()">${c}</button>`).join('')}</div>
  <div class="grid">${EX.map((x, n) => x[0] === exCat ? `<button class="item" style="--i:${n % 8}" onclick="openEx(${n})">${move(x)}<b>${x[1]}</b></button>` : '').join('')}</div>
  <div class="card"><h3>תרגיל משלי (${exCat})</h3><div class="row"><input id="nx" placeholder="שם התרגיל"></div><label>תמונה (לא חובה) <input type="file" accept="image/*" onchange="pickExPhoto(this.files[0])"></label><div class="row"><button class="main" onclick="newEx()">${icon('plus')} יצירת תרגיל</button></div></div>
  <div class="card"><h3>האימון של היום</h3>${list.map((e, x) => `<div class="line"><span>${esc(e.n)}: ${e.s}×${e.r}, ${e.k} ק״ג</span><button aria-label="הסרה" onclick="day().workout.splice(${x},1); save(); render()">${icon('x')}</button></div>`).join('') || 'לחצי על תרגיל כדי להוסיף'}
    ${sets ? `<h3>עצימות ${level}</h3>${sets} סטים` : ''}</div>
  <div class="card"><h3>טיימר מנוחה: <span id="rt">${rest}</span></h3><div class="row">${[60, 90, 120].map(s => `<button onclick="rest=${s}">${s} שניות</button>`).join('')}</div></div>`;
}
function openEx(n) {
  exSel = EX[n];
  const field = (id, label, v) => `<label>${label}<input id="${id}" type="number" min="0" value="${v}"></label>`;
  $('sheet').innerHTML = `<div class="panel">${move(exSel)}<h2>${exSel[1]}</h2><div class="row">${field('es','סטים',3)}${field('er','חזרות',10)}${field('ek','ק״ג',0)}</div>
    <label>צילום משלי לתרגיל (אפשר שתי תמונות: התחלה וסוף) <input type="file" accept="image/*" multiple onchange="swapImg(this.files)"></label><p>מאמץ: <b id="ev">7</b> מתוך 10</p><input id="ee" type="range" min="1" max="10" value="7" oninput="$('ev').textContent=this.value">
    <div class="row"><button class="main" onclick="addEx()">${icon('plus')} הוספה לאימון</button><button onclick="closeSheet()">סגירה</button></div></div>`;
  $('sheet').className = 'on';
}
function addEx() {
  const e = { n:exSel[1], s:+$('es').value, r:+$('er').value, k:+$('ek').value, e:+$('ee').value };
  if (!e.s || !e.r) return toast('חסרים סטים או חזרות');
  day().workout.push(e); save(); closeSheet(); render(); toast('נוסף לאימון');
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
function dailyReminder() {
  const b = document.createElement('button');
  b.className = 'daily';
  b.innerHTML = `${icon('bell')}<span><b>אל תשכחי!</b><br>${daily()}</span>`;
  b.onclick = () => b.remove();
  document.body.append(b);
  setTimeout(() => b.remove(), 6000);
  if (window.Notification?.permission === 'granted' && localStorage.getItem('nogaDaily') !== today()) {
    new Notification('אל תשכחי!', { body:daily() });
    localStorage.setItem('nogaDaily', today());
  }
}
$('splash').onclick = () => { $('splash').classList.add('out'); $('splash').onclick = null; setTimeout(dailyReminder, 1800); };
render();

// צעדים שמגיעים מ"קיצורי דרך" באייפון: index.html?steps=1234
const incoming = new URLSearchParams(window.location?.search || '').get('steps');
if (incoming) {
  const n = Math.round(parseFloat(incoming.replace(/,/g, '')));
  if (n >= 0) { day().s = n; save(); render(); toast(`הצעדים עודכנו: ${n}`); }
  history.replaceState(null, '', location.pathname);
}

let left = false, openMacro = '', pickedDay = today();
const MACROS = { 'חלבון':'p', 'פחמימות':'c', 'שומן':'f' };
const IDEAS = [['חזה עוף',120],['יוגורט חלבון',200],['קוטג׳ 5%',150],['טונה במים',100],['ביצים',110],['עדשים מבושלות',200],['טופו',150]];

function enhanceHome() {
  const ring = document.querySelector('.ring'), card = ring.closest('.card'), t = eaten();

  // לחיצה על העיגול: כמה אכלתי / כמה נשאר
  const rest_ = Math.round(GOAL.k - t.k);
  if (left) ring.firstElementChild.innerHTML = `<b>${Math.abs(rest_)}</b><small>${rest_ >= 0 ? 'קלוריות נשארו' : 'מעל היעד'}</small>`;
  ring.tabIndex = 0; ring.setAttribute('role', 'button');
  ring.onclick = () => { left = !left; render(); };
  ring.onkeydown = e => { if (e.key === 'Enter') ring.onclick(); };
  ring.insertAdjacentHTML('afterend', '<small class="hint">לחיצה על העיגול או על שורה מציגה עוד</small>');

  // לחיצה על חלבון / פחמימות / שומן: מאיפה זה הגיע
  card.querySelectorAll('.bar').forEach(barEl => {
    const label = barEl.previousElementSibling, name = label.textContent.split(':')[0], key = MACROS[name];
    const b = document.createElement('button');
    b.className = 'tap'; b.setAttribute('aria-expanded', openMacro === name);
    label.before(b); b.append(label, barEl);
    b.onclick = () => { openMacro = openMacro === name ? '' : name; render(); };
    if (openMacro !== name) return;
    const sums = {};
    day().meals.flatMap(m => m.items).forEach(i => sums[i.n] = (sums[i.n] || 0) + total([i])[key]);
    const top = Object.entries(sums).filter(x => x[1] >= .5).sort((a, z) => z[1] - a[1]).slice(0, 3);
    b.insertAdjacentHTML('afterend', `<div class="src">${top.map(([n, v]) => `${esc(n)}: ${Math.round(v)} ג׳`).join('<br>') || 'עדיין אין מה להציג היום'}</div>`);
  });

  card.insertAdjacentHTML('afterend', ideas(t) + week());
}

function ideas(t) {
  const need = Math.round(GOAL.p - t.p), room = GOAL.k - t.k;
  if (need < 10) return '';
  const list = IDEAS.map(([n, g]) => ({ n, g, v: total([{ n, g }]) })).filter(x => x.v.k <= room)
    .sort((a, z) => z.v.p / z.v.k - a.v.p / a.v.k).slice(0, 3);
  if (!list.length) return '';
  return `<div class="card"><h3>חסרים עוד ${need} ג׳ חלבון</h3>${list.map(x => `<button class="idea" onclick="pickIdea('${x.n}',${x.g})"><span>${x.n}, ${x.g} ג׳</span><span>${Math.round(x.v.p)} ג׳ חלבון</span></button>`).join('')}</div>`;
}
function pickIdea(n, g) {
  tab = 1; view = 'סופר'; render();
  openFood(LIST.findIndex(f => f[0] === n));
  $('fg').value = g; live();
}

function week() {
  const days = Array.from({ length:7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - 6 + i);
    const key = d.toLocaleDateString('en-CA'), rec = data[key];
    return { key, rec, name: d.toLocaleDateString('he-IL', { weekday:'narrow' }), t: total(rec?.meals.flatMap(m => m.items) || []) };
  });
  const max = Math.max(GOAL.k, ...days.map(d => d.t.k));
  const p = days.find(d => d.key === pickedDay) || days[6];
  return `<div class="card"><h3>השבוע שלי</h3><div class="week">${days.map(d => `<button class="${d === p ? 'on' : ''}" onclick="pickedDay='${d.key}'; render()" aria-label="${d.key}: ${Math.round(d.t.k)} קלוריות"><span class="col"><i style="height:${d.t.k / max * 100}%"></i></span>${d.name}</button>`).join('')}</div>
  <p>${Math.round(p.t.k)} קלוריות, ${Math.round(p.t.p)} ג׳ חלבון<br>${(p.rec?.w || 0) / 1000} ליטר מים, ${p.rec?.s || 0} צעדים</p></div>`;
}

// בחלון המוצר: כמה מהיעד היומי יתמלא אחרי ההוספה
const baseLive = live;
live = () => {
  baseLive();
  const t = total([...day().meals.flatMap(m => m.items), ...items, { n:sel[0], g:+$('fg').value }]);
  $('lv').insertAdjacentHTML('beforeend', `<br><small>עם מה שבעגלה: ${Math.round(t.k)} מתוך ${GOAL.k} קלוריות, ${Math.round(t.p)} מתוך ${GOAL.p} ג׳ חלבון</small>`);
};

const baseRender = render;
render = () => { baseRender(); if (tab === 0) enhanceHome(); };
shownTab = -1;
render();

// ===== הערכה לפי כמויות ביתיות =====
// משקל ליחידה / פרוסה, בגרמים (הערכה, אפשר לשנות)
const PIECE = {'לחם מלא':35,'מוצרלה':25,'צהובה':20,'ביצים':55,'עגבנייה':120,'מלפפון':100,'פלפל':150,'בצל':110,'גזר':70,'אבוקדו':150,'בננה':110,'תפוח':180,'תפוז':150,'אגס':170,'אפרסק':130,'קיווי':75,'תמרים':8,'תות':12,'פיתה':80,'טורטייה':60,'ביסקוויט':10,'זיתים':4,'חזה עוף':150,'פרגית':100,'תפוח אדמה':150,'בטטה אפויה':200};
const CUP = {'אורז מבושל':160,'פסטה מבושלת':140,'קינואה':170,'שיבולת שועל':90,'גרנולה':110,'חלב 3%':240,'חלב שקדים':240};
const ALIAS = {'לחם':'לחם מלא','ביצה':'ביצים','עגבניה':'עגבנייה','עגבניות':'עגבנייה','מלפפונים':'מלפפון','אורז':'אורז מבושל','פסטה':'פסטה מבושלת','עוף':'חזה עוף','טונה':'טונה במים','יוגורט':'יוגורט חלבון','קוטג':'קוטג׳ 5%','חלב':'חלב 3%','גבינה צהובה':'צהובה','טחינה':'טחינה גולמית','שמן':'שמן זית','בטטה':'בטטה אפויה','תמר':'תמרים','זית':'זיתים'};
const WORDS = {'חצי':.5,'רבע':.25,'שליש':.33,'אחד':1,'אחת':1,'שני':2,'שתי':2,'שתיים':2,'שלוש':3,'שלושה':3,'ארבע':4,'ארבעה':4};

function parseLine(line) {
  const keys = [...Object.keys(FOODS), ...Object.keys(ALIAS)].sort((a, b) => b.length - a.length);
  const key = keys.find(k => line.includes(k));
  if (!key) return null;
  const n = ALIAS[key] || key, rest = line.replace(key, ' ');
  let q = parseFloat(rest.match(/\d+(\.\d+)?/)?.[0]) || 0;
  const word = rest.split(/\s+/).find(w => WORDS[w]);
  if (!q && word) q = WORDS[word];
  if (/וחצי/.test(rest)) q = (q || 1) + .5;
  if (/וחצי/.test(rest) === false && /ורבע/.test(rest)) q = (q || 1) + .25;
  let one;
  if (/גרם|ג׳|מ״ל/.test(rest)) one = 1;
  else if (/כפית|כפיות/.test(rest)) one = 5;
  else if (/כף|כפות/.test(rest)) one = n === 'שמן זית' ? 14 : 16;
  else if (/כוס/.test(rest)) one = CUP[n] || 150;
  else if (q >= 10 && !/יחיד|פרוס/.test(rest)) one = 1;
  else one = PIECE[n] || 100;
  return { n, g: Math.round((q || 1) * one) };
}

function estimate() {
  const lines = $('est').value.split(/[,\n+]/).map(s => s.trim()).filter(Boolean);
  if (!lines.length) return toast('כתבי מה אכלת');
  const missed = [];
  lines.forEach(l => { const r = parseLine(l); r ? items.push(r) : missed.push(l); });
  render();
  if (items.length) openCart();
  if (missed.length) toast('לא זיהיתי: ' + missed.join(', '));
}

const renderBeforeEstimate = render;
render = () => {
  renderBeforeEstimate();
  if (tab !== 1 || view !== 'סופר') return;
  $('cart').insertAdjacentHTML('afterend', `<div class="card"><h3>מה אכלתי, בערך</h3><textarea id="est" rows="4" style="width:100%;font:inherit" placeholder="2 פרוסות לחם, 3 פרוסות מוצרלה, חצי עגבנייה, כף שמן זית"></textarea><div class="row"><button class="main" onclick="estimate()">חישוב</button></div></div>`);
};
render();
