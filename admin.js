// ===== מנהלת, פרסום לכולם, סרטונים ויומן אימונים =====// ===== מנהלת, פרסום לכולם, סרטונים ויומן אימונים =====
const ADMIN_HASH = '38b9cdc52de293403b2d15081d1d448747b53da59084f0d9bcd036eb943ccdec';
let pub = { food:{}, ex:{}, video:{}, foods:[], exList:[], recipes:[] };
let admin = localStorage.getItem('nogaAdmin') === '1';
data.foodImg ||= {}; data.video ||= {}; data.log ||= [];

const panel = html => { $('sheet').innerHTML = `<div class="panel">${html}</div>`; $('sheet').className = 'on'; };
const foodImg = n => data.foodImg[n] || pub.food[n];
const videoOf = n => n in data.video ? data.video[n] : pub.video[n];

function loginForm() {
  panel(`<h2>כניסת מנהלת</h2><div class="row"><input id="au" placeholder="שם משתמש" autocapitalize="off" autocorrect="off"></div><div class="row"><input id="ap" type="password" placeholder="סיסמה"></div><div class="row"><button class="main" onclick="login()">כניסה</button><button onclick="closeSheet()">סגירה</button></div>`);
}
async function login() {
  const bytes = new TextEncoder().encode($('au').value.trim().toLowerCase() + ':' + $('ap').value);
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(b => b.toString(16).padStart(2, '0')).join('');
  if (hash !== ADMIN_HASH) return toast('שם משתמש או סיסמה שגויים');
  admin = true; localStorage.setItem('nogaAdmin', '1'); closeSheet(); render(); toast('את מחוברת כמנהלת');
}
function logout() { admin = false; localStorage.removeItem('nogaAdmin'); render(); }

// --- GitHub ---
function gh() {
  let g = JSON.parse(localStorage.getItem('nogaGH') || 'null');
  if (g) return g;
  panel(`<h2>חיבור ל-GitHub (פעם אחת)</h2><div class="row"><input id="go" placeholder="שם המשתמש ב-GitHub" value="${location.hostname.endsWith('github.io') ? location.hostname.split('.')[0] : ''}"></div><div class="row"><input id="gr" placeholder="שם הריפו" value="${location.pathname.split('/')[1] || 'noga-s_fitness'}"></div><div class="row"><input id="gt" type="password" placeholder="Token"></div><div class="row"><button class="main" onclick="saveGH()">שמירה</button></div>`);
  return null;
}
function saveGH() {
  localStorage.setItem('nogaGH', JSON.stringify({ o:$('go').value.trim(), r:$('gr').value.trim(), t:$('gt').value.replace(/\s/g, '') }));
  closeSheet(); toast('נשמר. עכשיו לחצי שוב על הפעולה');
}
async function upload(path, base64) {
  const g = gh(), url = `https://api.github.com/repos/${g.o}/${g.r}/contents/${path}`;
  const headers = { Authorization:`Bearer ${g.t}`, Accept:'application/vnd.github+json' };
  const old = await fetch(url, { headers, cache:'no-store' });
  if (old.status === 401) localStorage.removeItem('nogaGH');
  if (!old.ok && old.status !== 404) throw Error(old.status);
  const sha = old.ok ? (await old.json()).sha : undefined;
  const res = await fetch(url, { method:'PUT', headers, body:JSON.stringify({ message:'update ' + path, content:base64, sha }) });
  if (!res.ok) { if (res.status === 401) localStorage.removeItem('nogaGH'); throw Error(res.status); }
}
const toBase64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(blob); });

async function publish() {
  if (!gh()) return;
  toast('מפרסמת...');
  const merge = (a, b, key) => [...new Map([...a, ...b].map(x => [key(x), x])).values()];
  const next = {
    food:{ ...pub.food, ...data.foodImg }, ex:{ ...pub.ex, ...data.exImg }, video:{ ...pub.video, ...data.video },
    foods:merge(pub.foods, data.custom, f => f[0]), exList:merge(pub.exList, data.ex, x => x[1]),
    recipes:merge(pub.recipes, data.recipes || [], r => r[0])
  };
  try {
    await upload('content.json', await toBase64(new Blob([JSON.stringify(next)])));
    pub = next; toast('פורסם! יופיע אצל כולם בעוד דקה-שתיים');
  } catch (e) { toast('הפרסום נכשל (' + e.message + ')'); }
}

// --- תמונות וסרטונים ---
async function setFoodImg(name, file) {
  if (!file) return;
  const img = await createImageBitmap(file), c = document.createElement('canvas');
  c.width = 400; c.height = 400 * img.height / img.width;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  data.foodImg[name] = c.toDataURL('image/jpeg', .7); save(); closeSheet(); render(); toast('התמונה נשמרה, לא לשכוח לפרסם');
}
async function setVideo(name, file) {
  if (!file || !gh()) return;
  if (file.size > 25e6) return toast('הסרטון גדול מדי (עד 25MB), כדאי לקצר');
  toast('מעלה סרטון...');
  try {
    const path = `media/${Date.now()}.${file.name.split('.').pop().toLowerCase()}`;
    await upload(path, await toBase64(file));
    data.video[name] = path; save(); closeSheet(); toast('הסרטון עלה, עכשיו לפרסם לכולם');
  } catch (e) { toast('ההעלאה נכשלה (' + e.message + ')'); }
}

const baseOpenFood = openFood;
openFood = n => {
  baseOpenFood(n);
  const name = LIST[n][0], box = $('sheet').firstElementChild;
  if (foodImg(name)) box.querySelector('img').src = foodImg(name);
  if (admin) box.insertAdjacentHTML('beforeend', `<p><label>תמונה למוצר <input type="file" accept="image/*" onchange="setFoodImg(LIST[${n}][0], this.files[0])"></label></p>`);
};
const baseOpenEx = openEx;
openEx = n => {
  baseOpenEx(n);
  const name = EX[n][1], box = $('sheet').firstElementChild, v = videoOf(name);
  if (v) box.querySelector('h2').insertAdjacentHTML('afterend', `<video src="${v}" controls playsinline preload="metadata" style="width:100%;max-height:50vh;border-radius:14px"></video>`);
  if (admin) box.insertAdjacentHTML('beforeend', `<p><label>סרטון הדרכה <input type="file" accept="video/*" onchange="setVideo(EX[${n}][1], this.files[0])"></label></p>`);
};
const baseOpenCart = openCart;
openCart = () => { baseOpenCart(); swapPics($('sheet')); };
function swapPics(root) { root.querySelectorAll('img[alt]').forEach(i => { if (foodImg(i.alt)) i.src = foodImg(i.alt); }); }

// --- יומן אימונים ---
function saveWorkout() {
  if (!day().workout.length) return toast('קודם מוסיפים תרגיל');
  const name = clean($('wn').value) || [...new Set(day().workout.map(e => EX.find(x => x[1] === e.n)?.[0]).filter(Boolean))].join(' + ') || 'אימון';
  data.log.push({ date:today(), name, ex:day().workout }); day().workout = []; save(); render(); party('האימון נשמר!');
}
function removeLog(i) { data.log.splice(i, 1); save(); render(); }
const when = d => new Date(d + 'T12:00').toLocaleDateString('he-IL', { weekday:'long', day:'numeric', month:'numeric' });
function logCard() {
  const rows = data.log.map((w, i) => `<div class="line"><span><b>${esc(w.name)}</b><br><small>${when(w.date)} · ${w.ex.map(e => esc(e.n)).join(', ')}</small></span><button aria-label="מחיקה" onclick="removeLog(${i})">${icon('x')}</button></div>`).reverse().slice(0, 7).join('');
  return `<div class="card"><h3>האימונים שלי</h3>${rows || 'עדיין לא נשמרו אימונים'}</div>`;
}

const renderBeforeAdmin = render;
render = () => {
  renderBeforeAdmin();
  const s = $('screen');
  swapPics(s);
  if (tab === 0) {
    s.querySelector('.ring').closest('.card').insertAdjacentHTML('afterend', logCard());
    s.insertAdjacentHTML('beforeend', `<div class="row">${admin ? '<button class="main" onclick="publish()">שמירה לכולם</button><button onclick="logout()">יציאה ממצב מנהלת</button>' : '<button onclick="loginForm()">כניסת מנהלת</button>'}</div>`);
  }
  if (tab === 2) {
    s.querySelectorAll('.item').forEach(b => {
      const name = EX[b.getAttribute('onclick').match(/\d+/)[0]][1], imgs = !data.exImg[name] && pub.ex[name];
      if (imgs) b.firstElementChild.outerHTML = `<span class="move">${imgs.map(u => `<img src="${u}" alt="">`).join('')}</span>`;
    });
    if (day().workout.length) s.querySelector('#rt').closest('.card').insertAdjacentHTML('beforebegin', `<div class="card"><h3>סיימת?</h3><div class="row"><input id="wn" placeholder="שם האימון (לא חובה)"><button class="main" onclick="saveWorkout()">שמירת אימון</button></div></div>`);
  }
};

// --- טעינת התוכן שפורסם ---
fetch('content.json?t=' + Date.now(), { cache:'no-store' }).then(r => r.ok ? r.json() : null).then(c => {
  if (!c) return;
  pub = { ...pub, ...c };
  pub.foods.forEach(f => { if (!FOODS[f[0]]) { LIST.push(f); FOODS[f[0]] = f.slice(3); } });
  pub.exList.forEach(x => { if (!EX.some(e => e[1] === x[1])) EX.push(x); });
  pub.recipes.forEach(r => { if (!allRecipes().some(a => a[0] === r[0])) RECIPES.push(r); });
  render();
}).catch(() => {});
render();

// ===== תמונות כקבצים, מחיקת סרטון והסרת מוצרים =====
data.hide ||= {};
const isHidden = n => ({ ...pub.hide, ...data.hide })[n];
let queue = Promise.resolve();
// העלאות אחת אחרי השנייה, כדי שלא יתנגשו
const uploadImage = dataUrl => {
  const job = queue.then(async () => {
    const path = `media/${Date.now()}-${Math.floor(Math.random() * 1e6)}.jpg`, g = gh();
    await upload(path, dataUrl.split(',')[1]);
    return `https://raw.githubusercontent.com/${g.o}/${g.r}/HEAD/${path}`;
  });
  queue = job.catch(() => {});
  return job;
};
async function shrink(file) {
  const img = await createImageBitmap(file), c = document.createElement('canvas');
  c.width = 400; c.height = 400 * img.height / img.width;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .7);
}
setFoodImg = async (name, file) => {
  if (!file || !gh()) return;
  toast('מעלה תמונה...');
  try {
    data.foodImg[name] = await uploadImage(await shrink(file));
    save(); closeSheet(); render(); toast('התמונה עלתה, לא לשכוח לפרסם');
  } catch (e) { toast('ההעלאה נכשלה (' + e.message + ')'); }
};
const baseSwapImg = swapImg;
swapImg = async files => {
  if (!admin) return baseSwapImg(files);
  if (!files.length || !gh()) return;
  const name = exSel[1];
  toast('מעלה תמונות...');
  try {
    const urls = [];
    for (const f of [...files].slice(0, 2)) urls.push(await uploadImage(await shrink(f)));
    data.exImg[name] = urls; save(); closeSheet(); render(); toast('התמונות עלו, לא לשכוח לפרסם');
  } catch (e) { toast('ההעלאה נכשלה (' + e.message + ')'); }
};

publish = async () => {
  const g = gh();
  if (!g) return;
  toast('מפרסמת, לא לסגור...');
  try {
    await queue;
    // תמונות ישנות ששמורות בטלפון הופכות לקבצים
    for (const n in data.foodImg) if (data.foodImg[n].startsWith('data:')) data.foodImg[n] = await uploadImage(data.foodImg[n]);
    for (const n in data.exImg) for (let i = 0; i < data.exImg[n].length; i++)
      if (data.exImg[n][i].startsWith('data:')) data.exImg[n][i] = await uploadImage(data.exImg[n][i]);
    save();
    const res = await fetch(`https://api.github.com/repos/${g.o}/${g.r}/contents/content.json`, { headers:{ Authorization:`Bearer ${g.t}`, Accept:'application/vnd.github.raw+json' }, cache:'no-store' });
    if (res.status === 401) localStorage.removeItem('nogaGH');
    if (!res.ok && res.status !== 404) throw Error(res.status);
    const old = res.ok ? await res.json() : {};
    const merge = (a = [], b = [], i = 0) => [...new Map([...a, ...b].map(x => [x[i], x])).values()];
    const next = {
      food:{ ...old.food, ...data.foodImg }, ex:{ ...old.ex, ...data.exImg },
      video:{ ...old.video, ...data.video }, hide:{ ...old.hide, ...data.hide }, hideR:{ ...old.hideR, ...data.hideR },
      foods:merge(old.foods, data.custom), exList:merge(old.exList, data.ex, 1), recipes:merge(old.recipes, data.recipes)
    };
    await upload('content.json', await toBase64(new Blob([JSON.stringify(next)])));
    pub = next; render(); toast('פורסם! יופיע אצל כולם בעוד כמה דקות');
  } catch (e) { toast('הפרסום נכשל (' + e.message + ')'); }
};

const openExBefore = openEx;
openEx = n => {
  openExBefore(n);
  const name = EX[n][1], box = $('sheet').firstElementChild, imgs = !data.exImg[name] && pub.ex[name];
  if (imgs) box.firstElementChild.outerHTML = `<span class="move">${imgs.map(u => `<img src="${u}" alt="">`).join('')}</span>`;
  if (admin && videoOf(name)) box.insertAdjacentHTML('beforeend', `<div class="row"><button onclick="removeVideo(${n})">מחיקת הסרטון</button></div>`);
};
function removeVideo(n) { data.video[EX[n][1]] = ''; save(); closeSheet(); toast('הסרטון הוסר, לא לשכוח לפרסם'); }

const openFoodBefore = openFood;
openFood = n => {
  openFoodBefore(n);
  if (admin) $('sheet').firstElementChild.insertAdjacentHTML('beforeend', `<div class="row"><button onclick="setHidden(${n}, true)">הסרת המוצר מהסופר</button></div>`);
};
function setHidden(n, v) { data.hide[LIST[n][0]] = v; save(); closeSheet(); render(); toast(v ? 'המוצר הוסר, לא לשכוח לפרסם' : 'המוצר הוחזר, לא לשכוח לפרסם'); }

const renderBeforeHide = render;
render = () => {
  renderBeforeHide();
  if (tab !== 1 || view !== 'סופר') return;
  const s = $('screen');
  s.querySelectorAll('.grid .item').forEach(b => { if (isHidden(LIST[b.getAttribute('onclick').match(/\d+/)[0]][0])) b.remove(); });
  s.querySelectorAll('#all option').forEach(o => { if (isHidden(o.value)) o.remove(); });
  const gone = LIST.map((f, n) => [f[0], n]).filter(x => isHidden(x[0]));
  if (admin && gone.length) s.insertAdjacentHTML('beforeend', `<details class="card"><summary>מוצרים שהוסרו (${gone.length})</summary>${gone.map(([name, n]) => `<div class="line"><span>${esc(name)}</span><button onclick="setHidden(${n}, false)">החזרה</button></div>`).join('')}</details>`);
};
render();

// ===== מחיקת מתכונים =====
data.hideR ||= {};
const recipeHidden = n => ({ ...pub.hideR, ...data.hideR })[n];
function setRecipeHidden(x, v) {
  if (v && !confirm('למחוק את המתכון?')) return;
  data.hideR[allRecipes()[x][0]] = v; save(); render();
  toast(v ? 'המתכון נמחק, לא לשכוח לפרסם' : 'המתכון הוחזר, לא לשכוח לפרסם');
}
const addRecipeBefore = addRecipe;
addRecipe = () => {
  const n = clean($('rn').value);
  if (recipeHidden(n)) data.hideR[n] = false;
  addRecipeBefore();
};
const renderBeforeRecipes = render;
render = () => {
  renderBeforeRecipes();
  if (tab !== 1 || view !== 'מתכונים') return;
  const s = $('screen'), all = allRecipes();
  s.querySelectorAll('button[onclick^="cook("]').forEach(b => {
    const x = +b.getAttribute('onclick').match(/\d+/)[0];
    if (recipeHidden(all[x][0])) b.closest('.card').remove();
    else if (admin) b.insertAdjacentHTML('afterend', ` <button onclick="setRecipeHidden(${x}, true)">מחיקה</button>`);
  });
  const gone = all.map((r, x) => [r[0], x]).filter(r => recipeHidden(r[0]));
  if (admin && gone.length) s.insertAdjacentHTML('beforeend', `<details class="card"><summary>מתכונים שנמחקו (${gone.length})</summary>${gone.map(([name, x]) => `<div class="line"><span>${esc(name)}</span><button onclick="setRecipeHidden(${x}, false)">החזרה</button></div>`).join('')}</details>`);
};
render();
