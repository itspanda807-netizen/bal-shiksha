// Twemoji (CC-BY 4.0) SVG icons, emoji/ folder mein.
function emojiImg(e, size) {
  const hex = [...e].map(c => c.codePointAt(0)).filter(c => c !== 0xfe0f).map(c => c.toString(16)).join("-");
  return `<img src="emoji/${hex}.svg" width="${size}" height="${size}" alt="${e}" style="vertical-align:middle">`;
}
// Alphabet, ginti, Marathi barakhadi aur comic story pages.

// ---------- Comic viewer (panels wala topic) ----------
let comicPages = [], comicIdx = 0, comicTopic = null;
function openComic(tp) {
  comicTopic = tp; current = tp; comicIdx = 0;
  comicPages = [];
  for (let i = 0; i < tp.panels.length; i += 2) comicPages.push(tp.panels.slice(i, i + 2));
  show("topic");
  document.getElementById("quizCard").classList.add("hidden");
  document.getElementById("resultCard").classList.add("hidden");
  renderComic();
}
function renderComic() {
  const lc = document.getElementById("lessonCard");
  lc.classList.remove("hidden");
  const last = comicIdx === comicPages.length - 1;
  lc.innerHTML = `<h2 style="margin-top:0">${comicTopic.title}</h2>
    <p style="color:#777">${comicIdx + 1} / ${comicPages.length}</p>
    ${comicPages[comicIdx].map(p => `<div style="border:4px solid #222;border-radius:10px;background:${comicTopic.color};padding:12px;margin-bottom:12px">
      <div style="font-size:64px;text-align:center">${p.e}</div>
      <div style="background:#fff;border:3px solid #222;border-radius:12px;padding:10px;font-size:17px">${p.s}</div>
      ${p.b ? `<div style="background:#fffbe6;border:3px solid #222;border-radius:24px;padding:8px 14px;font-size:17px;margin-top:10px;display:inline-block">🗨️ ${p.b}</div>` : ""}
    </div>`).join("")}
    <button class="btn alt" onclick="speak(comicPages[comicIdx].map(p => p.s + ' ' + (p.b || '')).join(' '))">🔊</button>
    <button class="btn gray" onclick="comicPrev()" ${comicIdx === 0 ? "disabled" : ""}>← Pichla</button>
    <button class="btn" onclick="${last ? "startQuiz()" : "comicNext()"}">${last ? "Quiz shuru karo ➜" : "Agla page ➜"}</button>`;
}
function comicNext() { comicIdx++; renderComic(); window.scrollTo(0, 0); }
function comicPrev() { comicIdx--; renderComic(); window.scrollTo(0, 0); }

// ---------- Alphabet (A-Z, 5 topics) ----------
const ALPHA_G = [
  [["A","🍎","Apple"],["B","🐻","Bear"],["C","🐱","Cat"],["D","🐶","Dog"],["E","🥚","Egg"]],
  [["F","🐟","Fish"],["G","🐐","Goat"],["H","🎩","Hat"],["I","🍦","Ice cream"],["J","🍹","Juice"]],
  [["K","🪁","Kite"],["L","🦁","Lion"],["M","🥭","Mango"],["N","🪺","Nest"],["O","🍊","Orange"]],
  [["P","🖊️","Pen"],["Q","👑","Queen"],["R","🐰","Rabbit"],["S","☀️","Sun"],["T","🐯","Tiger"]],
  [["U","☂️","Umbrella"],["V","🚐","Van"],["W","⌚","Watch"],["X","🎻","Xylophone"],["Y","🪀","Yo-yo"],["Z","🦓","Zebra"]]
];
const ALPHA_LABEL = { hi: "वर्णमाला", en: "Alphabet", mr: "इंग्रजी अक्षरे" };
const ALPHA_Q = {
  hi: x => `कौन सा चित्र "${x}" से शुरू होता है?`,
  en: x => `Which picture starts with "${x}"?`,
  mr: x => `"${x}" ने सुरू होणारे चित्र कोणते?`
};
const ALPHA_STORY = {
  hi: "हर अक्षर का चित्र देखो और अक्षर ज़ोर से बोलो।",
  en: "Look at each picture and say the letter out loud.",
  mr: "प्रत्येक अक्षराचे चित्र पाहा आणि अक्षर मोठ्याने म्हणा."
};
function buildAlpha(lang) {
  return ALPHA_G.map((g, gi) => {
    const ok0 = [];
    const quiz = [0, 1].map(k => {
      const c = g[k], w = g[k + 2];
      const ok = c[1] + " " + c[2], bad = w[1] + " " + w[2];
      const opts = k % 2 ? [bad, ok] : [ok, bad];
      return { q: ALPHA_Q[lang](c[0]), o: opts, a: opts.indexOf(ok) };
    });
    return {
      id: "alpha" + gi, icon: "🔤", color: "#fff9d6",
      title: `${ALPHA_LABEL[lang]} ${g[0][0]}–${g[g.length - 1][0]}`,
      subtitle: g.map(x => x[0]).join(" "),
      lesson: g.map(x => `${x[0]} = ${x[1]} ${x[2]}`).join(", "),
      story: ALPHA_STORY[lang],
      quiz
    };
  });
}

// ---------- Ginti (1-10) ----------
const NUMW = {
  hi: ["एक","दो","तीन","चार","पाँच","छह","सात","आठ","नौ","दस"],
  en: ["One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"],
  mr: ["एक","दोन","तीन","चार","पाच","सहा","सात","आठ","नऊ","दहा"]
};
const NUM_LABEL = { hi: "गिनती", en: "Counting", mr: "अंक मोजा" };
const NUM_Q = { hi: "यहाँ कितने हैं?", en: "How many are there?", mr: "येथे किती आहेत?" };
const NUM_STORY = { hi: "हर संख्या के चित्र गिनो।", en: "Count the pictures for each number.", mr: "प्रत्येक अंकाचे चित्र मोजा." };
function buildNum(lang, from, to) {
  const pic = n => ["🍎", "⭐", "🌸"][n % 3].repeat(n);
  const items = [];
  for (let n = from; n <= to; n++) items.push({ n, w: NUMW[lang][n - 1] });
  const quiz = [0, 1].map(k => {
    const it = items[k];
    const wrong = it.n === to ? it.n - 1 : it.n + 1;
    const ok = String(it.n), bad = String(wrong);
    const opts = k % 2 ? [bad, ok] : [ok, bad];
    return { q: `${pic(it.n)}  ${NUM_Q[lang]}`, o: opts, a: opts.indexOf(ok) };
  });
  return {
    id: "num" + from, icon: "🔢", color: "#e4f0ff",
    title: `${NUM_LABEL[lang]} ${from}–${to}`,
    subtitle: items.map(i => i.n).join(" "),
    lesson: items.map(i => `${i.n} = ${i.w}`).join(", "),
    story: NUM_STORY[lang] + " " + items.map(i => pic(i.n)).join(" "),
    quiz
  };
}

// ---------- Marathi barakhadi ----------
const MR_BARA = [
  { id: "bara1", icon: "📝", color: "#e6ffe6", title: "बाराखडी: क ख ग घ", subtitle: "क से कमळ",
    lesson: "क = कमळ, ख = खरबूज, ग = गाय, घ = घर",
    story: "ही अक्षरे एकदा वाचा, मग मोठ्याने म्हणा: क, ख, ग, घ.",
    quiz: [
      { q: "'ग' ने कोणता शब्द सुरू होतो?", o: ["🐄 गाय", "🌸 फूल"], a: 0 },
      { q: "'घ' ने कोणता शब्द सुरू होतो?", o: ["🍎 सफरचंद", "🏠 घर"], a: 1 } ] },
  { id: "bara2", icon: "📝", color: "#e6ffe6", title: "बाराखडी: च छ ज झ", subtitle: "च से चमचा",
    lesson: "च = चमचा, छ = छत्री, ज = जहाज, झ = झाड",
    story: "ही अक्षरे एकदा वाचा, मग मोठ्याने म्हणा: च, छ, ज, झ.",
    quiz: [
      { q: "'छ' ने कोणता शब्द सुरू होतो?", o: ["☂️ छत्री", "🚗 गाडी"], a: 0 },
      { q: "'झ' ने कोणता शब्द सुरू होतो?", o: ["🌳 झाड", "🐟 मासा"], a: 0 } ] },
  { id: "bara3", icon: "📝", color: "#e6ffe6", title: "बाराखडी: ट ड ढ", subtitle: "ट से टोपी",
    lesson: "ट = टोपी, ड = डमरू, ढ = ढग",
    story: "ही अक्षरे एकदा वाचा, मग मोठ्याने म्हणा: ट, ड, ढ.",
    quiz: [
      { q: "'ट' ने कोणता शब्द सुरू होतो?", o: ["🧢 टोपी", "🐘 हत्ती"], a: 0 },
      { q: "'ड' ने कोणता शब्द सुरू होतो?", o: ["🥁 डमरू", "🌧️ पाऊस"], a: 0 } ] }
];

// ---------- Comic story (Hindi) ----------
const COMIC1 = {
  id: "comic1", icon: "📖", color: "#fff0e6", title: "कॉमिक: चूहा और हाथी", subtitle: "पन्ने पलटो और पढ़ो",
  lesson: "", story: "",
  panels: [
    { e: "🐭", s: "जंगल में एक छोटा चूहा रहता था।", b: "मैं छोटा हूँ, पर बहादुर हूँ!" },
    { e: "🐘", s: "एक दिन एक बड़ा हाथी उसके पास से गुज़रा।", b: "अरे छोटे, रास्ता दो!" },
    { e: "🕸️", s: "हाथी जाल में फँस गया। वह ज़ोर से चिल्लाया।", b: "कोई मेरी मदद करो!" },
    { e: "🐭", s: "चूहा दौड़कर आया और तेज़ दाँतों से जाल काट दिया।", b: "चिंता मत करो, मैं हूँ!" },
    { e: "🐘🐭", s: "हाथी आज़ाद हो गया। अब दोनों दोस्त बन गए।", b: "दोस्ती में कोई छोटा-बड़ा नहीं होता!" },
    { e: "🎉", s: "सबने मिलकर ताली बजाई।", b: "शाबाश, चूहा!" }
  ],
  quiz: [
    { q: "हाथी किसमें फँस गया था?", o: ["🕸️ जाल", "🏠 घर"], a: 0 },
    { q: "चूहे ने जाल कैसे काटा?", o: ["🦷 तेज़ दाँतों से", "🔨 हथौड़े से"], a: 0 }
  ]
};

// ---------- Tap-to-learn grids (1-100 aur A-Z) ----------
let gridTopic = null, gridSeen = new Set();
function openGrid(tp) {
  gridTopic = tp; current = tp; gridSeen = new Set();
  show("topic");
  document.getElementById("quizCard").classList.add("hidden");
  document.getElementById("resultCard").classList.add("hidden");
  renderGrid(null);
}
function renderGrid(sel) {
  const lc = document.getElementById("lessonCard");
  lc.classList.remove("hidden");
  const tp = gridTopic;
  const box = sel === null ? `<p style="color:#777">${tp.hint}</p>` : (tp.items[sel].car ? '<div id="stage"></div>' : tp.items[sel].ex);
  lc.innerHTML = `<h2 style="margin-top:0">${tp.title}</h2>
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">
      ${tp.items.map((it, i) => `<button onclick="tapTile(${i})" style="font-size:22px;padding:8px 0;border-radius:12px;border:2px solid ${sel === i ? '#ff7a59' : '#ccc'};background:${gridSeen.has(i) ? '#d4f8d4' : '#fff'};cursor:pointer">${it.v}<div style="font-size:11px;color:#555">${it.sub}</div></button>`).join("")}
    </div>
    <div class="card" style="margin-top:14px;text-align:center;min-height:120px">${box}</div>`;
}
function tapTile(i) {
  const tp = gridTopic, it = tp.items[i];
  gridSeen.add(i);
  if (!it.car) speak(it.say);
  renderGrid(i);
  if (it.car) playCartoon(it.car, tp.lang);
  if (gridSeen.size === tp.items.length) {
    progress[tp.lang + "-" + tp.id] = { passed: true, stars: 3, score: tp.items.length, total: tp.items.length };
    saveProgress();
  }
}

// Numbers 1-100
const G_NUMWORDS = {
  hi: "एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे सौ".split(" "),
  mr: "एक दोन तीन चार पाच सहा सात आठ नऊ दहा अकरा बारा तेरा चौदा पंधरा सोळा सतरा अठरा एकोणीस वीस एकवीस बावीस तेवीस चोवीस पंचवीस सव्वीस सत्तावीस अठ्ठावीस एकोणतीस तीस एकतीस बत्तीस तेहतीस चौतीस पस्तीस छत्तीस सदतीस अडतीस एकोणचाळीस चाळीस एकेचाळीस बेचाळीस त्रेचाळीस चव्वेचाळीस पंचेचाळीस सेहेचाळीस सत्तेचाळीस अठ्ठेचाळीस एकोणपन्नास पन्नास एकावन्न बावन्न त्रेपन्न चौपन्न पंचावन्न सत्तावन्न अठ्ठावन्न एकोणसाठ साठ एकसष्ट बासष्ट त्रेसष्ट चौसष्ट पासष्ट सहासष्ट सदुसष्ट अडुसष्ट एकोणसत्तर सत्तर एक्काहत्तर ब्याहत्तर त्र्याहत्तर चौर्‍याहत्तर पंच्याहत्तर शहात्तर सत्त्याहत्तर अठ्ठ्याहत्तर एकोणऐंशी ऐंशी एक्क्याऐंशी ब्याऐंशी त्र्याऐंशी चौऱ्याऐंशी पंच्याऐंशी शहाऐंशी सत्त्याऐंशी अठ्ठ्याऐंशी एकोणनव्वद नव्वद एक्क्याण्णव ब्याण्णव त्र्याण्णव चौऱ्याण्णव पंच्याण्णव शहाण्णव सत्त्याण्णव अठ्ठ्याण्णव नव्व्याण्णव शंभर".split(" ")
};
const G_ONES = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const G_TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function enWord(n) {
  if (n === 100) return "one hundred";
  if (n < 20) return G_ONES[n];
  return G_TENS[Math.floor(n / 10)] + (n % 10 ? "-" + G_ONES[n % 10] : "");
}
function gWord(lang, n) { return lang === "en" ? enWord(n) : G_NUMWORDS[lang][n - 1]; }
const G_NUM_LABEL = { hi: "गिनती", en: "Numbers", mr: "अंक" };
const G_NUM_HINT = {
  hi: "किसी संख्या पर टच करो, वो बोलेगी और नीचे उदाहरण दिखेगा।",
  en: "Tap a number to hear it. An example appears below.",
  mr: "कोणत्याही अंकावर टच करा, तो बोलेल आणि खाली उदाहरण दिसेल."
};
function buildGNum(lang, from, to) {
  const items = [];
  for (let n = from; n <= to; n++) {
    const w = gWord(lang, n);
    const pic = Array.from({ length: Math.min(n, 10) }, () => emojiImg("🍎", 36)).join("") + (n > 10 ? " …" : "");
    items.push({ v: String(n), sub: w, say: w,
      ex: `<div style="font-size:26px;font-weight:bold">${n} = ${w}</div><div style="font-size:26px;margin-top:6px">${pic}</div>` });
  }
  return { id: "g" + from, lang, icon: "🔢", color: "#e4f0ff", title: `${G_NUM_LABEL[lang]} ${from}–${to}`, hint: G_NUM_HINT[lang], items };
}

// Letters A-Z
const G_LETTERS = [
  ["A","🍎","Apple"],["B","🐻","Bear"],["C","🐱","Cat"],["D","🐶","Dog"],["E","🥚","Egg"],
  ["F","🐟","Fish"],["G","🐐","Goat"],["H","🎩","Hat"],["I","🍦","Ice cream"],["J","🍹","Juice"],
  ["K","🪁","Kite"],["L","🦁","Lion"],["M","🥭","Mango"],["N","🪺","Nest"],["O","🍊","Orange"],
  ["P","🖊️","Pen"],["Q","👑","Queen"],["R","🐰","Rabbit"],["S","☀️","Sun"],["T","🐯","Tiger"],
  ["U","☂️","Umbrella"],["V","🚐","Van"],["W","⌚","Watch"],["X","🎻","Xylophone"],["Y","🪀","Yo-yo"],["Z","🦓","Zebra"]
];
const G_LET_LABEL = { hi: "अक्षर", en: "Letters", mr: "अक्षरे" };
const G_LET_HINT = {
  hi: "किसी अक्षर पर टच करो, वो बोलेगा और नीचे चित्र दिखेगा।",
  en: "Tap a letter to hear it. A picture example appears below.",
  mr: "कोणत्याही अक्षरावर टच करा, ते बोलेल आणि खाली चित्र दिसेल."
};
function buildGLet(lang, from, to) {
  const items = G_LETTERS.slice(from, to).map(([L, e, w]) => ({
    v: L, car: [L, e, w], sub: emojiImg(e, 28), say: lang === "en" ? `${L} for ${w}` : `${L}, ${w}`,
    ex: `<div>${emojiImg(e, 96)}</div><div style="font-size:24px;font-weight:bold;margin-top:6px">${L} = ${w}</div>`
  }));
  return { id: "gl" + from, lang, icon: "🔤", color: "#fff9d6", title: `${G_LET_LABEL[lang]} ${G_LETTERS[from][0]}–${G_LETTERS[to - 1][0]}`, hint: G_LET_HINT[lang], items };
}

const EXTRA2_TOPICS = {
  hi: [...[[1,20],[21,40],[41,60],[61,80],[81,100]].map(([a,b]) => buildGNum("hi", a, b)),
       ...[[0,13],[13,26]].map(([a,b]) => buildGLet("hi", a, b)), COMIC1],
  en: [...[[1,20],[21,40],[41,60],[61,80],[81,100]].map(([a,b]) => buildGNum("en", a, b)),
       ...[[0,13],[13,26]].map(([a,b]) => buildGLet("en", a, b))],
  mr: [...[[1,20],[21,40],[41,60],[61,80],[81,100]].map(([a,b]) => buildGNum("mr", a, b)),
       ...[[0,13],[13,26]].map(([a,b]) => buildGLet("mr", a, b)), ...MR_BARA]
};
