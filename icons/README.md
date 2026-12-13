# CityFix — мобильді қосымша (PWA)

Алматы тұрғындары қаладағы мәселелерді (шұңқыр, жанбайтын шам, қоқыс т.б.) **телефон камерасымен түсіріп**, **GPS арқылы нақты картада белгілеп** жібереді. Қала қызметі өтініштерді **dashboard-та** қабылдап, тағайындайды және шешеді. Тұрғын әр өзгерісті хабарламадан көреді.

- Нақты карта: **OpenStreetMap** (Leaflet кітапханасы). Мекенжай автоматты анықталады (Nominatim). Өтініштің ішінде «Картада ашу (2GIS)» сілтемесі бар.
- Тілдер: **қазақша / орысша / ағылшынша**. Тақырып: **жарық / қараңғы / жүйелік**. Таңдау сақталады.
- Телефонға **қосымша ретінде орнатылады** (PWA): өз иконкасы бар, браузер жолағынсыз ашылады.


> **2.0 нұсқа (13 желтоқсан 2026):** дизайн Figma-дағы «CityFix 2.0» стиліне көшірілді — көк градиент, қызғылт-сары негізгі батырма (#D4450C, WCAG 4.5:1), Montserrat + Inter, дөңгелек батырмалар, жүзіп тұратын «шыны» мәзір. Оператор панелінде: бірнеше өтінішті бірден тағайындау, «кейін» фотосымен ғана жабу, жылдам жауап үлгілері.

## What's new in 2.1

- **Translations rewritten** (kk default, ru, en) with one glossary: report = өтініш / обращение / report; support = "Me too (+1)"; statuses Received, Assigned, In progress, Resolved, Reopened. Every key exists in all three languages.
- **Name at sign-up**: after the SMS code a new phone gets a "Your name" screen (first name 2-30 letters, optional last name). Everyone else sees "Aruzhan S."; each report stores an `authorName` snapshot. "Hide my name" still works.
- **SMS code lockout**: wrong code shows the attempts left; after 5 wrong codes the number is blocked for 45 minutes (stored in localStorage per phone number, live mm:ss countdown, also on the phone screen).
- **Address search** (Nominatim, 600 ms debounce, min 3 chars, 1 request/second, cache, aborts stale requests) on the home map with a "Reports nearby" list, and in report step 2 (moves the pin, fills the address; the address can also be typed by hand).
- **Reopen**: "Problem still there? Reopen" (notifications and report page) asks for confirmation, then opens step 4 with everything prefilled. The same report is updated: status `reopened`, +3 days deadline, supports kept, rating cleared. Allowed for 7 days after the fix. New status colour #DC2626.
- **Profile editing**: change the name (once per 30 days, with confirmation) and the phone number (new SMS code, same lockout).
- **Separate staff panel** at `/staff/` (no link from the resident app, `noindex`). Staff login with a 5-attempt / 15-minute lock, session in sessionStorage, logout button. Demo account: `operator@cityfix.kz` / `CityFix2026!` (defined in `dashboard.js`; the real product must use Firebase Authentication).
- **Layout is stable across languages** in the staff panel: fixed widths, fixed table columns, ellipsis with tooltips.

## GitHub Pages-ке шығару (Netlify орнына)
1. github.com → New repository → `cityfix` → **Public** → Create.
2. «uploading an existing file» → осы папканың **ішіндегі** барлық файлдарды (`icons` папкасымен бірге) сүйреп тастаңыз → Commit.
3. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
4. 1–2 минуттан кейін: `https://ЛОГИН.github.io/cityfix/` (тұрғын) және `.../staff/` (оператор).

## Файлдар

| Файл | Не үшін |
|---|---|
| `index.html`, `resident.js` | Тұрғынның мобильді қосымшасы |
| `staff/index.html`, `staff/staff.css`, `dashboard.js` | Қала қызметінің панелі (оператор), мекенжайы `/staff/`. Логикасы түбірдегі `dashboard.js` файлында |
| `core.js` | Ортақ код: аудармалар (kk/ru/en), деректер, карта, GPS, фото, мекенжай іздеу, диалог, әрекет шектеуі |
| `style.css` | Дизайн (Figma-дағы түстер мен шрифт) |
| `config.js` | **Firebase кілттері осында қойылады** |
| `manifest.webmanifest`, `sw.js`, `icons/` | PWA: орнату, иконка, офлайн |
| `firestore.rules` | Firebase дерекқорының қауіпсіздік ережелері |

---

## 1-қадам. Интернетке шығару (5 минут, тегін)

Камера мен GPS телефонда тек **https** сайтта жұмыс істейді, сондықтан алдымен сайтты шығарамыз.

1. https://app.netlify.com/drop бетін ашыңыз (Google арқылы тіркелуге болады).
2. **`cityfix-pwa` папкасын** беттегі алаңға сүйреп тастаңыз.
3. Бірнеше секундтан кейін `https://...netlify.app` сілтемесі пайда болады. Бұл — сіздің сайтыңыз.
4. Телефоннан осы сілтемені ашыңыз:
   - **Android (Chrome):** Профиль → «Қосымшаны телефонға орнату» немесе мәзір → «Install app».
   - **iPhone (Safari):** «Бөлісу» → «Басты экранға қосу».
5. Компьютерден `https://...netlify.app/staff/` ашыңыз — бұл қала қызметінің панелі.

> Firebase қосылмаған кезде қосымша **демо режимде** жұмыс істейді: деректер сол браузерде сақталады. Бір компьютердің екі қойындысында (`index.html` және `staff/`) бір-бірін бірден көреді. Телефон мен ноутбук арасында ортақ деректер үшін 2-қадамды жасаңыз.

## 2-қадам. Firebase қосу — ортақ деректер (10 минут, тегін)

1. https://console.firebase.google.com → **Add project** → атауы `cityfix` → Google Analytics қажет емес → **Create**.
2. Сол жақ мәзір: **Build → Firestore Database → Create database**.
   - Location: `eur3 (europe-west)` немесе кез келген жақын аймақ.
   - **Start in production mode** → Create.
3. **Rules** қойындысын ашып, ондағы мәтінді өшіріп, осы жобадағы `firestore.rules` файлының мазмұнын қойыңыз → **Publish**.
4. ⚙️ **Project settings → General → Your apps → `</>` (Web)** → атауы `cityfix-web` → Register app.
5. Шыққан `firebaseConfig = { ... }` объектісін көшіріп, `config.js` ішіндегі `firebase: null` орнына қойыңыз. Мысалы:
   ```js
   firebase: {
     apiKey: "AIza...",
     authDomain: "cityfix-xxxx.firebaseapp.com",
     projectId: "cityfix-xxxx",
     storageBucket: "cityfix-xxxx.appspot.com",
     messagingSenderId: "123...",
     appId: "1:123...:web:abc..."
   },
   ```
6. Netlify-де сайтыңызды ашып → **Deploys** → папканы қайта сүйреп тастаңыз (жаңа нұсқа шығады).
7. Dashboard-ты ашсаңыз, «Нақты уақыт» деген жасыл белгі шығады. Бос болса, **«Үлгі деректерді жүктеу»** батырмасын басыңыз — Бостандық ауданында 8 мысал өтініш пайда болады.

> Фотолар кішірейтіліп (≈100 КБ) тікелей Firestore-да сақталады. Firebase Storage жаңа жобаларда ақылы жоспарды талап ететіндіктен, бұл тегін жоспарда жұмыс істеудің ең қарапайым жолы.

## 3-қадам. Қорғауда көрсету (2 минут)

1. Ноутбукта `/staff/` (operator@cityfix.kz), телефонда орнатылған CityFix қосымшасы ашық тұрады.
2. Телефонда **«Хабарлау»** → **«Суретке түсіру»** (шын камера) → **«Келесі»**.
3. Карта телефонның **GPS-ы бойынша** өз орныңызды көрсетеді, мекенжай өзі шығады → **«Осы орынды растау»**.
4. Жақын жерде өтініш болса, жүйе дубликатты ұсынады → «Жоқ, бұл басқа мәселе» → санат → **«Өтінішті жіберу»**.
5. Ноутбукта өтініш **бірден** пайда болады (фотосымен). Оны ашып → **Тағайындау** → **Жұмысты бастау** → **Шешілді деп белгілеу**.
6. Телефонда **«Хабарламалар»** белгісінде қызыл сан шығады → өтінішті ашып, **бағалаңыз**.

## Жергілікті компьютерде іске қосу (міндетті емес)

```bash
cd cityfix-pwa
python -m http.server 8000
```
Браузерде `http://localhost:8000/index.html` және `http://localhost:8000/staff/`.
(`index.html`-ді файл ретінде тікелей ашпаңыз — PWA мен GPS жергілікті серверсіз дұрыс жұмыс істемейді.)

## Шектеулер (мұғалімге айтуға болады)

- **Staff панеліне кіру демо-аккаунтпен** (`operator@cityfix.kz`): құпиясөз браузер кодында тұр. Нақты өнімде операторлар Firebase Authentication арқылы кіреді, статусты тек солар өзгертеді.
- **SMS шын жіберілмейді**: код экранда көрсетіледі (демо). Бірақ аккаунт телефон нөміріне байланған: Firebase қосылса, бір нөмірмен кез келген құрылғыдан сол профиль мен өтініштер ашылады (`docs/FIREBASE_SETUP.md`).
- **Карта — OpenStreetMap**. 2GIS картасына ауысу үшін 2GIS Platform Manager-ден кілт алып, `core.js`-тегі `makeMap` функциясын MapGL JS API-ге ауыстыру керек.
- Мекенжай Nominatim (OpenStreetMap) сервисінен алынады; ол секундына 1 сұранысқа дейін рұқсат етеді — демо үшін жеткілікті.
- Фото өлшемі ≈100 КБ-қа дейін кішірейтіледі.
