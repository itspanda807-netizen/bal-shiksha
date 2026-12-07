# Bal Shiksha - APK aur Play Store steps

## Step 1: Website par host karo (free)
1. GitHub par free account banao.
2. Naya public repository banao, naam: bal-shiksha
3. Is folder ki sari files upload karo (index.html, manifest.json, sw.js, icon-192.png, icon-512.png, privacy-policy.html)
4. Settings > Pages > Source: "Deploy from branch", branch: main, folder: / (root)
5. Aapko link milega: https://USERNAME.github.io/bal-shiksha/
   (Ye link HTTPS par hona zaroori hai. Netlify.com par drag-and-drop bhi chalega.)

## Step 2: PWABuilder se APK
1. https://www.pwabuilder.com par jao
2. Apna link (https://USERNAME.github.io/bal-shiksha/) daalo aur Start
3. Score check karo, manifest aur service worker dono green hone chahiye
4. "Package for stores" > Android > Google Play
5. Package ID: in.balshiksha.app (ya apna domain ulta likho)
6. Signing key generate karke download karo, ise kabhi kho mat dena
7. AAB (.aab) file download karo

## Step 3: Google Play Console
1. play.google.com/console par $25 one-time fee ke saath developer account banao
2. "Create app" > naam: Bal Shiksha, free app
3. Production ya Internal testing track par AAB upload karo
4. Store listing: short aur full description (Hindi/English), 512x512 icon, feature graphic (1024x500), phone screenshots (kam se kam 2)
5. Privacy policy URL: https://USERNAME.github.io/bal-shiksha/privacy-policy.html
6. App content: "Target audience" mein 5 saal se kam bachhe ya Families choose karo. Ads: No. Data safety: "No data collected".
7. Content rating questionnaire bharo, phir review ke liye bhejo.

## Zaroori
- privacy-policy.html mein [DATE] aur [APNA EMAIL YAHAN LIKHO] badal dena.
- Play review mein 1 se 7 din lag sakte hain. Pehli baar account verification mein thoda time lagta hai.
- Narration ke liye har phone par Hindi/Marathi voice install nahi hoti. Behtar hoga ki baad mein teacher ki recorded audio add karein.
