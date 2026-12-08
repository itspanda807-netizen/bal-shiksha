// Mini cartoon: letter tap karne par chhota animation + awaaz.
(function () {
  const s = document.createElement("style");
  s.textContent = `
    @keyframes cPop { 0% { transform: scale(0); } 70% { transform: scale(1.15); } 100% { transform: scale(1); } }
    @keyframes cDrop { 0% { transform: translateY(-170px); } 60% { transform: translateY(12px); } 80% { transform: translateY(-8px); } 100% { transform: translateY(0); } }
    @keyframes cWiggle { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-10deg); } 75% { transform: rotate(10deg); } }
    @keyframes cFade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`;
  document.head.appendChild(s);
})();

let cartoonArgs = null;
function playCartoon(car, lang) {
  cartoonArgs = [car, lang];
  const st = document.getElementById("stage");
  if (!st) return;
  const [L, e, w] = car;
  st.innerHTML = `<div style="position:relative;height:260px;background:linear-gradient(#bfe9ff,#fff7e6);border-radius:14px;overflow:hidden">
    <div style="position:absolute;left:0;right:0;top:4px;text-align:center;font-size:110px;font-weight:bold;color:#ff7a59;animation:cPop .6s ease-out both">${L}</div>
    <div style="position:absolute;left:0;right:0;top:120px;text-align:center;animation:cDrop 1s ease-out .6s both"><div style="display:inline-block;animation:cWiggle .6s ease-in-out 2s 2">${emojiImg(e, 110)}</div></div>
    <div style="position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:24px;font-weight:bold;animation:cFade .6s ease-out 2.6s both">${w}</div>
  </div>`;
  const phrase = lang === "en" ? `${L} for ${w}` : lang === "hi" ? `${L} से ${w}` : `${L} म्हणजे ${w}`;
  speak(phrase);
}
function playCartoonAgain() { if (cartoonArgs) playCartoon(cartoonArgs[0], cartoonArgs[1]); }
