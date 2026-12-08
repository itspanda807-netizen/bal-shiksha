# Bal Shiksha: content kaise badlein (bina code ke)

App ka saara content `content.json` file mein hai. Is file ko GitHub par edit karke save karne se app apne-aap naya content dikhane lagta hai. Naya APK banane ki zarurat nahi.

## File kaise edit karein (GitHub par)
1. GitHub par repository kholo, phir `content.json` par tap karo.
2. Pencil (✏️) icon par tap karo.
3. Badlav karo.
4. Neeche **Commit changes** par tap karo.
5. 2-3 minute baad app ko refresh karo.

Laptop par ye aur aasan hai. Phone par bhi ho sakta hai, par dhyan se.

## Topic ka structure
Har topic ek object hai. `{` aur `}` ke beech ke fields badlo:

```
{
  "id": "matra",
  "icon": "✏️",
  "color": "#e8f5e9",
  "title": "मात्राएँ: का, कि, की",
  "subtitle": "क के साथ मात्रा",
  "lesson": "क + ा = का, क + ि = कि, क + ी = की।",
  "story": "मात्रा अक्षर का रूप बदल देती है।",
  "quiz": [
    { "q": "क + ा = ?", "o": ["का", "कि"], "a": 0 }
  ]
}
```

- **title / subtitle / lesson / story:** seedha text badlo.
- **quiz:** `q` sawal hai, `o` options hain, `a` sahi jawab ka number hai (pehla option = 0, dusra = 1, aur aage).
- **icon / color:** emoji aur background rang.

## Comic (panels) topic
Comic topic mein `quiz` ke baad ya pehle `panels` hota hai:

```
"panels": [
  { "e": "🐭", "s": "Kahani ki line yahan.", "b": "Speech bubble yahan." },
  { "e": "🐘", "s": "Agli line.", "b": "" }
]
```
- `e`: emoji (scene).
- `s`: kahani ki line.
- `b`: bolne wala text (khali ho to na likho).

## Naya topic jodna
Kisi language ki list (`"hi"`, `"en"`, `"mr"`) ke andar `[` aur `]` ke beech ek naya `{ ... }` block jodo, aur us se pehle comma `,` lagao. Har `id` alag honi chahiye.

## Galti se file kharab ho jaye
- Comma (`,`) aur quotes (`"`) dhyan se rakho.
- Agar app mein purana content dikhe, to koi galti hai. GitHub par `content.json` ka history dekho, aur purana version wapas le aao.
- Jo bhi badlav karo, pehle ek topic par test karo.

## Naye topic, naye subject, ya grid (A-Z, 1-100) ke liye
Numbers aur letters ke tiles ke liye `"items"` ka structure bada hai. Ye badalna mushkil hai, isliye iske liye mujhe bata dein, main naya block bana kar de dunga.
