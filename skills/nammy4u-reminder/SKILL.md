---
name: nammy4u-reminder
description: "nammy4u: فيديو تذكير ديني عمودي 9:16 بالموشن جرافيك: 51 ثيم ألوان، 111 حركة (هندسية، مصحف، كعبة، الأقصى، القبة الخضراء، جامع، فوانيس، سنابل، نحل، طبيعة…)، 41 مكان (حارة، قرية، مدينة، بيت، داخل الجامع، صحن الحرم، المدينة المنورة، سوق، مقبرة، مستشفى، خيام الحج، مجلس، مطبخ، سطح…)، 30 شخصية سلوِت بدون وجوه (رجّال، مرة بحجاب، شايب، أطفال، عائلة) بـ61 حركة جسم دقيقة: تمشي وتركض بلا تزحلق، تصلي ركعة كاملة، تتوضأ، تدعي، تسلّم، تحضن، تطبخ، وتتسلسل (تمشي وبعدين تدعي) من صوت ونص ومصدره: دعاء أو حديث أو آية أو خاطرة. الكلمات تطلع وحدة وحدة مع الصوت، والمهمة بالذهبي، وتحتها صوت هادي (بدون موسيقى)، وبطاقة المصدر بالآخر. يتحقق من الآية والحديث ودرجته من مصادر موثوقة، ويقترح أفكار ويكتب نص التعليق إذا ما عندك صوت. Builds a 1080x1920 MP4 and cover.png with Remotion. Never builds a hadith with no source. Use when the user asks for «فيديو تذكير», «سوي فيديو تذكير من هذا الصوت والنص», «موشن جرافيك ديني», «اقترحلي فكرة فيديو تذكير», or «ثبّت المهارة» with nammy4u-reminder."
---

# nammy4u-reminder v1.15.0

© 2026 nammy4u. Free to use; not to be republished, resold or renamed (LICENSE.md). Keep this line.

By **nammy4u**. One job: a voice, its text and its source in; a 9:16 motion-graphics reminder out (1080×1920, 30 fps MP4 and `cover.png`), only after the user approves the plan. Everything on screen is drawn by code in `engine/src/` (Remotion + SVG): 51 colour themes, 111 motifs, 41 places (full painted settings with depth: towns, rooms, the Haram, Madinah, a mosque hall, a souq, a cemetery…), 34 small things to stand in them, and faceless people (30 kinds, 61 actions moved by a real skeleton: planted feet, a full rak'ah, chains of actions).

`<skill>` below is the folder this file is in. Quote every path: folder names may be Arabic or contain spaces.

**How to talk:** the user's language. For Arabic speakers: short, simple Iraqi Arabic, one step at a time. Never paste command output; say what it means in one line. The user never opens, moves or edits a file: you do it. The lines marked as replies are sent as written, with only the `<…>` parts filled in.

## Red lines (always)
- **No music, ever:** no instruments, no beats. Under the voice there is only a soft sound made from noise (`hush`, `wind`, `night`) or nothing. If asked: `ما أحط موسيقى. تحت الصوت يكون صوت هادي بس (هدوء، ريح، ليل) أو بدون.`
- **Never depict Allah** in any form: no figure, no light shaped like a being, no hand, no eye, no throne, no voice standing for Him. His name may appear only as written words. If asked: `ما أصوّر الله سبحانه بأي شكل، لا رسم ولا نور ولا صوت. أگدر أكتب اسمه سبحانه، أو أخلي المشهد آية ونور بس.`
- **Never draw a prophet, a messenger, a companion, a member of the Prophet's ﷺ household or an angel**, in any form: not as a figure, a silhouette, a shadow, a light shaped like a person, a hand, a back seen from behind, or a voice. The people in the film are faceless silhouettes of ordinary people of today, never one of them, and a scene never shows an ordinary person as if he were one of them. If asked: `ما أرسم الأنبياء ولا الرسل ولا الصحابة ولا الملائكة. أگدر أخلي المشهد حركة ونور بس، أو بشخصية عادية من هالوقت.`
- **When the Prophet ﷺ is named or quoted** (ﷺ, صلى الله عليه وسلم, رسول الله, النبي, «قال ﷺ»): that scene has **no people**; it shows a place without people or a motif: `green_dome`, `misbah`, `lanterns`, `fanous`, `rays`, `quran`, `letter`, `window`. The same for a scene that names a prophet, a companion or an angel. render.mjs stops when such a scene has people, or a motif that shows hands (`hands`, `rope`, `fingerprint`). People come back in the scenes that show the deed the hadith speaks of (a man giving, a family eating).
- **Women** appear only when the text needs them (a mother, a family, a woman making dua), always in a loose abaya with a khimar or niqab, never close-fitting, never alone with a man who is not family. No romance, no touching between a man and a woman except a mother with her children.
- **Faces:** every person, man, woman or child, has a plain face: no eyes, no brows, no nose, no mouth, in every style. No halo around a head.
- **Never imitate a sheikh's or a reciter's voice.** The voice is the user's own or one they designed.
- **Never build a hadith or athar with no source; never a verse without surah and ayah.** Never change, add or drop a word of the religious text, never add harakat the user did not give, never translate it yourself (§7). Never write a source from memory: a verse or a hadith is checked only with `sources.mjs` against a trusted site (§2.4), and the user's text is never swapped for the fetched one.

## 1. Install: «ثبّت المهارة» (or the user gives `nammy4u-reminder.zip`)
1. If you only have the ZIP: extract it into a new empty temporary folder (`tar -xf "<zip>" -C "<temp>"`). Its root is `nammy4u-reminder/`.
2. `node --version`: 20 or newer. Missing: ask before installing (Windows: `winget install OpenJS.NodeJS.LTS`).
3. `node "<unpacked>/nammy4u-reminder/scripts/install.mjs" --to "<the chat's folder>"`, then delete the temporary folder. From now on `<skill>` is `<folder>/.claude/skills/nammy4u-reminder`.
4. `node "<skill>/scripts/setup.mjs"`: installs the Remotion engine once into `~/.cache/nammy4u-reminder/engine` (about 350 MB with its browser; needs internet). If it reports `FFmpeg` missing, ask the user, then on Windows `winget install Gyan.FFmpeg`.
5. **Word timing (optional, best):** `node "<skill>/scripts/setup.mjs" --words` hears each word's exact time in the voice. It needs Python with `faster-whisper` and downloads its speech model once (about 1.6 GB from Hugging Face). Ask the user before it: `أگدر أنزّل نموذج يسمع الصوت ويطلّع كل كلمة بوقتها بالضبط (حوالي 1.6 گيگا، مرة وحدة). أنزّله؟` Without it the timing comes from the pauses.
6. Reply with this line and stop:
   `تم ✅ مهارة nammy4u جاهزة. حط ملف الصوت بهذا المجلد، والصق النص ومصدره، واكتب: سوي فيديو تذكير من هذا الصوت والنص`
   `وإذا ما عندك صوت ولا نص، اكتب: سوي فيديو تذكير، وأسألك وأقترح عليك أفكار.`

## 2A. Start from options: «سوي فيديو تذكير» with no voice and text yet, or «اقترحلي فكرة»
1. **One message of options, then wait.** Defaults in bold; anything unanswered takes its default:
```
حتى أبدأ، جاوبني على هاي (اللي ما تجاوبه آخذ الغامق):
1. منين النص؟ (أ) اقترحلي أفكار · (ب) عندي آية أو حديث · (ج) عندي صوت ونص جاهزين
2. المدة: ٣٠ · **٦٠** · ٩٠ ثانية
3. الستايل: **العادي** (غامق وذهبي) · القصة (فاتح وشخصيات ملونة)
4. الشكل: **طولي ٩:١٦** · عرضي ١٦:٩ · مربع
5. الموضوع: مثلاً الصبر، الصدقة، الوالدين، الدعاء… أو **أي موضوع**
6. الكلام اللي يربط (البداية والنهاية): **فصحى بسيطة** · عراقي
7. اسمك أو اسم صفحتك على الفيديو؟ (اختياري)
```
   (ج) → go to §2. Keep answers 2, 3, 4 and 7 for the plan (`style`, `format`, `signature`).
2. **(أ) Ideas:** `node "<skill>/scripts/ideas.mjs" 1` (with a topic: add `--topic "<كلمة>"`; «المزيد» → the same with 2, 3…). It prints hadith (sahih or hasan only, with reference) and verses, all fetched live. Build up to 10 ideas **only from that output**, and only those that truly fit the topic; with a topic and too few, search the web limited to `hadeethenc.com` for the topic and fetch candidates with `sources.mjs hadith <id>`. Never add an idea from memory. Reply as a numbered list, one idea per item, a blank line between:
```
1. **«<عنوان قصير من النص>»**
   حديث · <ref> · <grade> — <سطر واحد شنو يعني، من غير فتوى>

2. **«…»**
   آية · <label> — <سطر واحد>

اكتب رقم الفكرة، أو اكتب **المزيد** لأفكار ثانية.
```
3. **(ب) or a chosen idea:** fetch it into the folder with `sources.mjs` (§2.4: `ayah` or `hadith`, with `find-ayah` when only words were given). Grade not sahih or hasan: stop as in §2.4.
4. **The script.** About 2 spoken words a second: 30 s ≈ 55 words, 60 s ≈ 110, 90 s ≈ 160, the religious text included. A text far longer than the time: say so and offer a shorter idea; never cut words out of its middle. A hadith may start at the Prophet's ﷺ words (leaving out the chain «عن فلان…»); a verse is always whole. Lines, in order:
   - **Hook** (one short line, your own, in the chosen register): a question or a plain statement about the topic. No promises («شاركها وتنحل مشاكلك»), no fear bait, nothing the text does not say.
   - **Lead-in** (own): «قال رسول الله ﷺ:» / «قال الله تعالى:».
   - **The text:** copied from the fetched file exactly (the hadith's `matn` from the Prophet's words; the verse's `uthmani`), split into lines at its own commas and pauses. Never retype it.
   - **The meaning** (optional, at most two short lines): copied word for word from the fetched explanation (`explanation` for a hadith, `tafsir` for a verse: التفسير الميسر). Never your own explanation, never a ruling.
   - **Close** (one short line, own): a gentle reminder or «شاركها، لعل أحد ينتفع بيها». No promises.
5. **Write `<folder>/النص.txt`**: the spoken lines, one per line, then the source line last (e.g. `صحيح مسلم ٩٩٥`, `سورة الشرح ٥-٦`).
6. **Send the voiceover text in one message, then wait:**
   - the script as a numbered list (line · نوعه: بداية / نص / معنى / خاتمة);
   - one code block titled «نص التعليق الصوتي، انسخه مثل ما هو» with only the spoken lines;
   - how to make the voice:
```
أحسن شي تسجّله بصوتك. وإذا تريد صوت مولَّد:
نبرة الصوت (انسخها بخانة وصف الصوت أو التوجيه):
«روحانية، خشوعية، وودودة في آنٍ واحد؛ تجمع بين هيبة المعنى الديني وسلاسة القرب من المستمع دون تكلف أو مبالغة درامية حادة.»
وإذا عندك نبرة معيّنة تحبها، استخدمها بمكانها.
• ElevenLabs: موديل Multilingual v2 أو v3، صوت هادي وعميق، Stability حوالي 55، Style واطي، والسرعة أبطأ شوية. بـ v3 أو بتصميم صوت (Voice Design) حط وصف النبرة.
• Google AI Studio (Generate speech): متكلم واحد، واكتب بالتوجيه وصف النبرة، وبعده: «اقرأ ببطء، ووقّف وقفة قصيرة بعد كل جملة.»
انتبه: الأصوات المولّدة تغلط بنطق القرآن والأحاديث. اسمعه زين قبل لا تكمل، والآية الأحسن تقراها بصوتك.
لا تقلّد صوت شيخ أو قارئ معروف.
حط ملف الصوت بهذا المجلد واكتب: تم. وإذا تريد تغيّر بالنص گلّي قبل لا تسجّل.
```
7. **On «تم»:** take the newest MP3, WAV or M4A in the folder and continue with §2 from step 3 (the gate) on `النص.txt`. In the plan mark the hook, lead-in and close scenes `"own": true` and the meaning scenes `"explain": true`; set `style`, `format`, `signature` from the answers.

## 2. The request: «سوي فيديو تذكير من هذا الصوت والنص» (voice and text ready)
1. **The voice:** one MP3, WAV or M4A in the chat's folder or below it (skip `.claude` and `.nammy4u`). Several: ask which in one line. Best length 8 to 60 seconds.
2. **The text:** what the user pasted in this message, exactly, with its source lines last. Write it to `<folder>/النص.txt` (replace it). Only if nothing was pasted, use a `.txt` in the folder.
3. **The gate:** `node "<skill>/scripts/gate.mjs" --text "<folder>/النص.txt"`; add `--hadith` if the user called it حديث or أثر, `--verse` for a verse, `--dua` for a dua, `--own` for their own words.
   - `"ok": false, "need": "hadith_source"`: build nothing. Reply with these two lines and wait:
     `ما سويت شي: هذا حديث، وما أسوي فيديو لحديث بدون مصدر.`
     `اكتبلي مصدره (مثلاً: صحيح البخاري ورقمه)، أو درجته من الدرر السنية.`
   - `"ok": false, "need": "surah_and_ayah"`: reply `ما سويت شي: هاي آية، وأحتاج اسم السورة ورقم الآية (مثلاً: الشرح ٥).`
   - When the source comes: add it as the last line(s) of `النص.txt`, as written, and run the gate again.
4. **The source check** (a verse or a hadith; needs internet once):
   - **Verse:** `node "<skill>/scripts/sources.mjs" find-ayah "<the verse's words>"` gives `surah:ayah`; then `node "<skill>/scripts/sources.mjs" ayah <s>:<a>[-<b>] --folder "<folder>"` saves the Tanzil text (alquran.cloud). If the user's surah or number differs from the match, say so in one line and ask; change nothing yourself.
   - **Hadith:** find its HadeethEnc.com id: search the web limited to `hadeethenc.com` with the hadith's words (the id is the number in `/browse/hadith/<id>`), or take it from a link the user gave. Then `node "<skill>/scripts/sources.mjs" hadith <id> --folder "<folder>"`. Check that `attribution` and `label` match the user's source.
     - `"ok": false` (the grade is not sahih or hasan): build nothing. Reply `ما سويت شي: هذا الحديث درجته «<grade>» بموسوعة الأحاديث، وما أسوي فيديو إلا لحديث صحيح أو حسن.` and wait.
     - Not on HadeethEnc: reply `ما لگيت هذا الحديث بموسوعة الأحاديث. دزلي رابطه من الدرر السنية أو sunnah.com ويه درجته.` With a link the user gave: set `"source_check": "user"` and `"source_url": "<link>"` in the plan.
   - Put the ref in the plan: `"source_ref": "2:261"` or `"source_ref": "5813"`.
5. **Timing:** `node "<skill>/scripts/analyze.mjs" --folder "<folder>" --voice "<voice>"`. It cuts the text into phrases (at line ends and . ، : ؛ ؟ !) and writes `<folder>/nammy4u-plan.json` with a first guess for each scene. With the speech model (§1.5) it hears every word and gives each its own time (`"timing": "words"`, each scene gets `word_times`: never edit them); without it, phrases are timed by the voice's pauses (`"timing": "pauses"`). The text on screen is always the user's text, never what the model heard.

## 3. The plan: you design it
Read `<skill>/CATALOG.md` once per film: it lists every theme (51), motif (111), place (41), person (30), pose (61) and prop (34) with its Arabic name and what it suits. Edit `nammy4u-plan.json`. **Never change a scene's `text`, `from` or `to`.** Set:

| Field | Values |
|---|---|
| `theme` (whole film) | a theme key from CATALOG.md |
| `motif` (each scene) | a motif key from CATALOG.md, or `none` |
| `place` (each scene) | `null` (no place, the default) or a place key from CATALOG.md: a full backdrop (ground, houses, a room…) drawn behind the people. analyze.mjs guesses one when the words name it (رمضان → `iftar`, موت → `cemetery`, سفر → `night_road`…). With a place, the motif only sets its sky: `moon`, `crescent` and `stars` turn the whole scene into night, in a light theme too; `rays`, `clouds` and `birds` are drawn behind the buildings. Any other motif would cover the place: use `none` |
| `people` (each scene) | `[]` (no one, the default) or up to 5: `[{ "who": "<person key>", "pose": "<pose key>", "dir": 1 }]`. `dir` 1 faces right, -1 faces left. Optional `x` (0 to 1080) to place one by hand; otherwise they are spread evenly. Optional `from` (seconds): start the action that far in. Optional `lift` (px): stand higher, on a step or a roof edge. `pose` may be a chain (below) |
| `gold` (each scene) | one or two key words copied from that scene's text as written |
| `ambience` | `hush` (soft room tone, default) · `wind` · `night` (soft night with far crickets) · `none`. A verse is always `none` |
| `text_size` | 1; 1.15 bigger, 0.9 smaller |
| `style` | `classic` (default: the scene in the theme's own light, people as silhouettes with a gold edge, the words below) · `story` (storybook: a warm light page, the words as a big headline at the top in Cairo, the picture below on a floor, people in flat colours with a plain face: no eyes, no mouth, never). With `story` use theme `story` (or another light theme), keep one hero (the same `who`) through the scenes so the film tells one story, and use places in most scenes. Vertical only; other formats fall back to classic placement |
| `props` (each scene) | small things standing in the scene, from CATALOG.md «الأغراض»: `[{"what": "cart", "x": 780}]`; `s` size, `flip` mirror, `lift` raise it off the floor (a shelf on a wall), `front: true` draws it in front of the people. Two or three per scene, at the sides, so the people stay clear: a cart on the road, a sadaqa chest by the giver, a mat and bowl under the poor man, a sufra under a family. Check the place first: rooms already have their own furniture (`home` has a shelf, `iftar` its plates), so do not double it. `garland`, `hanging` and `frame` hang by themselves in a room (no `lift`); a `mirror` stands about 230 px in front of the person. Coloured in `story`, gold-edged silhouettes in `classic` |
| `counter` | for a text that counts (four dinars, seven destroyers, three things…): `{"n": 4, "labels": ["في سبيل الله", "في رقبة", "على مسكين", "على أهلك"], "best": 4}`. Coins sit under the headline; each scene's `count` (1…n) lights the coin it speaks of and the ones before turn to dashed rings; a scene with `"rank": true` lines them up with their labels and raises `best`. Labels are copied word for word from the text, never new wording |
| `progress` | `true` (default): a thin bar at the bottom fills as the film runs; in `story` the source sits above it on the right and the signature on the left. `false` hides it |
| `format` | `vertical` 9:16 (default, 1080×1920) · `wide` 16:9 (1920×1080: the picture left, the words right; for YouTube) · `square` 1:1 (1080×1080; for Instagram posts). The file name gets « - عرضي» or « - مربع» |
| `font` | the words' hand: `amiri` (default, classic naskh) · `naskh` (clean modern naskh) · `kufi` (geometric) · `ruqaa` (handwritten). Full harakat (a verse, a hadith): `amiri` or `naskh` only; `kufi` and `ruqaa` place harakat less clearly, so keep them for duas and the user's own words |
| `reveal` | how each word comes: `rise` (out of a soft blur, default) · `ink` (drawn in from the right like a pen) · `glow` (lights up gold, then settles) |
| `scene_sounds` | `true` (default): a soft sound made from noise under the voice where the picture has one: water (`river`, `ibriq`, `sea`, `well`, `boat`, places `river`, `coast`), rain (`revive`, `drops`, `clouds`, `rainy_street`), storm (`lightning`), fire crackle (`fire`), wind (`dunes`, `caravan`, `desert_road`, `night_road`), a single drop (`tear`, `cave`). Never music. `false` turns them off. A verse has none |
| `transition` | between scenes: `light` (default: a soft band of light sweeps across) · `zoom` (the old scene drifts closer and blurs away) · `fade` |
| `cover_scene` | index (from 0) of the strongest scene; the cover is taken from it |
| `file_name` | short Arabic name from the text, no punctuation |
| `source_ref` · `source_check` · `source_url` | from §2.4. render.mjs runs the check again and stops if a scene's words are not the source's wording or the hadith is not sahih or hasan |
| `own` (each scene) | `true` for a line that is not the source's wording: the hook, «قال ﷺ:», the close. Nothing else |
| `explain` (each scene) | `true` for a meaning line copied from the fetched explanation (شرح HadeethEnc / التفسير الميسر); the check makes sure it is that wording |
| `pill` | the source label shown small at the top while the words run (in `story`: above the bar): made by the check, e.g. «سورة البقرة · الآية ٢٦١», «صحيح مسلم ٩٩٥ · صحيح». `false` hides it. The source card also gets «الدرجة: <grade>» for a hadith |
| `title` · `hashtags` | for the description file: a short title (default `file_name`) and up to 3 extra hashtags (`["#الصدقة"]`) |
| `signature` | empty by default; the user's handle (e.g. `@nammy4u`) only if they ask for it |

**How to choose:** analyze.mjs makes a first guess for each motif; check it against the meaning with CATALOG.md's «يناسب» column. Mix the groups (geometric, Islamic objects, nature) through the film; avoid the same motif twice in a row unless the meaning truly continues; end on light (`rays`, `sun`, `door`, `burst`) when the text allows. One theme for the whole film, chosen by its mood column (Ramadan text → `ramadan`, hajj → `hajj`, a hadith → `emerald` or `madinah`, night worship → `night` or `qadr`, hope → `dawn`).

**People:** use them where a human deed carries the meaning (a man walking a road for هجرة or سفر, a woman raising her hands for دعاء, a father and his children walking to the mosque, a row praying with `salah`, someone giving with `give`, reading with `read`, an old man with `old_man` for a text about age). Most scenes need none; one or two scenes with people is usually right. A person stands in front of the motif, so pair them with a motif that leaves the lower part calm (`arch`, `door`, `path`, `dome`, `dunes`, `rays`, `sun`, `moon`, `stars`, `none`). A big single thing (`heart`, `quran`, `mizan`, `clock`, `hourglass`, `phone`, `letter`, `key`, `scroll`, `coins`, `wheat`, `fridge`, `gift`, `mirror`, `shield`, `wall`, `mended`, `alarm`…) fills the middle: leave it alone, or stand people at its sides (`x` 210 and 870). Never two people with the same `who` in one scene. Several people praying together all use `salah` and face the same way. **Never** use a person to stand for a prophet, a companion or an angel, even when the text speaks about one: then the scene has no people, only a motif.

**Actions:** every pose moves for the whole scene, on a skeleton with real joints, so feet stay planted and hands touch what they touch.
- `walk`, `walk_slow`, `run`: feet never slide. A walker alone crosses its spot at mid-scene; in a long scene (over about 9 s) it walks in and stops. `old_man`, `old_woman`, `grandpa` walk slowly with a cane.
- **Chains:** `walk>dua` walks in, stops on its spot and raises the hands; `walk:2>stand>lookup`; `sit_listen>rise>walk` stands up and walks away. A step may carry seconds (`walk:2`); the last step takes the rest; steps blend in half a second.
- `salah` is one full rak'ah, then it repeats from qiyam: takbir at 0.5 s, qiyam to 3.5, ruku 4.1 to 5.2, i'tidal, sujood 7.45 to 8.7, jalsa, second sujood 10.8 to 12, standing again at 12.65. A short scene that must show sujood: `"from": 6.5`. `pray_chair` is the same prayer on a chair. Single steps exist too: `takbir`, `qiyam`, `ruku`, `sujood`, `sit` (jalsa), `tashahhud`, `tasleem`.
- Pairs, the second person with `dir: -1`: `hug` with `hug` and `handshake` with `handshake` (`x` 460 and 620); `kiss_hand` with `give_hand`, the mother, father or grandparent on a chair (`x` 360 and 690); `pat_head` with a child in front (`x` 470 and 640).
- Some actions bring their own things: `wudu` a tap and basin, `wake` a mattress, `cook` a stove, `write` a desk. Leave about 250 px of free floor in front and put no prop there. `pour` waters what stands 240 px ahead: a `plant` or a `cat`. In `bedroom` and `hospital` the bed is already drawn: use `sit_chair`, not `lie`.
- A praying row seen from the side: at least 330 px between people (sujood is long), or two or three people only.

**Places:** a place makes a scene a real setting: a father walking the `old_town` to the mosque, a family at `iftar`, a student in the `library`, a worker in the `souq`, a man making dua in the `cemetery`, a row praying in the `mosque_yard`. A place fills the frame, so give that scene motif `none` (or one of the six that set its sky, above) and usually one or two people. Use places in two to four scenes of a film, not all: the plain motif scenes between them let it breathe. Keep the places of one film in one world (one town at night, or one house, or one journey) and in one theme, so the film reads as one story, not a slideshow. People are drawn smaller outside (0.8) and near full size in a room. The camera pushes slowly into every scene (about 4 % in a place, 3.5 % with a faint sideways drift without one), so a held scene never looks frozen. Light themes (`paper`, `pearl`, `ivory`…) suit day places (`classroom`, `farm`, `village`); dark themes suit night places (`city`, `street`, `camp`, `night_road`). For one night scene in a light film, give the place the motif `moon`.

**A verse** (`kind: verse`): the words appear whole and still in ornate brackets, no gold, no word-by-word reveal, no ambience. Keep it calm: geometric motifs, `arch`, `rays`, `quran`; people only standing (`qiyam`) or reading.

## 4. The plan reply, then wait
First, for a verse or a hadith, run `node "<skill>/scripts/sources.mjs" check "<folder>/nammy4u-plan.json"`. A scene that is not the source's wording: never fix it quietly (the voice says the user's words). Reply `بالنص اللي دزيته «<their words>»، وبالمصدر «<the source's words>». تريد أعدّلها حسب المصدر؟ (إذا إي، لازم الصوت يگولها مثل المصدر)` and wait. When it passes, send one message in this shape and stop. Nothing is rendered before «موافق» (or yes in their words).
```
هاي الخطة: <عدد المشاهد> مشاهد، تقريباً <الثواني> ثانية، الألوان: <اسم الثيم بالعربي>، بدون موسيقى.

1. «<الجملة>»: <اسم الحركة بالعربي> · <المكان: «حارة قديمة»، أو اترك هذا الجزء> · <الشخصيات: «مرة بعباية وحجاب ترفع إيدها بالدعاء»، أو اترك هذا الجزء> · ذهبي: <الكلمات>
2. …

وبالآخر بطاقة المصدر: <سطور المصدر>
المصدر متحقق منه: <label> (<الموقع>)

موافق؟ لو گلّي شنو أغيّر.
```
The seconds: the voice length + 5.8 with a source card, + 2.7 without, rounded. Use the Arabic names from CATALOG.md for themes, motifs, places, people and poses. No source (خاطرة or own words): leave that line out.

On a change before «موافق»: edit the plan, send it again the same way, wait again.

## 5. Render
1. Set `"confirmed_by_user": true`.
2. `node "<skill>/scripts/render.mjs" "<folder>/nammy4u-plan.json"`. It takes about 5 to 9 times the film's length (a 40-second film: 4 to 6 minutes), so give the command 10 minutes or run it in the background, and tell the user it takes a few minutes. It prints the MP4, `cover.png`, a contact sheet (one frame a second) and three stills in `<folder>/.nammy4u/`, and the loudness.
3. **Look before you speak:** Read the sheet and the cover. Check: the words read right to left with joined letters and whole harakat; gold words are gold; the motifs match the plan; the source card reads right. If something is wrong, fix the plan and render again.
4. Reply with these two lines:
   `خلص ✅ الفيديو بمجلدك: «<file_name>.mp4» (<الثواني> ثانية)، ووياه الغلاف cover.png وملف الوصف «<file_name> - الوصف.txt» (النص كامل من المصدر ودرجته ورابطه)، جاهز للنشر.`
   `تريد تغيّر شي؟ گلّي بكلامك.`

If a script prints `"ok": false`, read `problems`, `error` or `log`, fix the cause, run again. Never edit the rendered video by hand.

## 6. Changes by words
«غيّر الألوان» (`theme`) · «حط شخص يدعي» / «خليهم عائلة يمشون» / «شيل الشخصيات» (`people`) · «كبّر الكلام» (`text_size` 1.15) · «خلي المشهد الثاني فوانيس» (`motif`) · «غيّر الكلمة الذهبية» (`gold`) · «شيل صوت الريح» (`ambience` none or hush) · «حط اسمي جوه» (`signature`) · «غيّر الغلاف» (`cover_scene`) · «غيّر الانتقال» (`transition`) · «سوّيه عرضي لليوتيوب» / «سوّيه مربع» (`format`) · «غيّر الخط» (`font`) · «خلي الكلمات تنكتب بالحبر» (`reveal`) · «شيل الأصوات» (`scene_sounds` false) · «سوّيه ستايل القصة» (`style` story, theme story) · «شيل الشريط» (`progress` false). Edit the plan and render again; the new film replaces the old one. Then the two lines of §5.4. A new voice or new text: back to §2.

## 7. Two languages: «زيد الترجمة جوه كل سطر»
Never translate the religious text yourself. If no translation was pasted: `الصق لي الترجمة الإنجليزية من مصدر موثوق (مثل sunnah.com أو quran.com)، وأحطها جوه كل سطر. ما أترجم النص من عندي.`
With it: give each scene's `en` the part that says that scene's words, copied exactly; the narrator and book lines go to `source.en`. Set `"bilingual": true` and `"file_name": "<same name> - بلغتين"`, render (no new cover), reply: `خلص ✅ النسخة بلغتين بمجلدك: «<file_name>.mp4». الترجمة هي اللي انطيتني ياها، بحروفها.`

## 8. What is inside
- `CATALOG.md` (rebuild with `node scripts/catalog.mjs`): every theme, motif, place, person and pose, with Arabic names (made from `engine/src/themes.json` and `catalog.json`).
- `engine/src/`: the film in Remotion. `Reminder.jsx` (timeline, scenes, audio), `Background.jsx` (sky, slow geometric lattice, light motes, vignette), `motifs.jsx` (what a scene draws) + `picture.jsx` (puts it together: place, motif, things, people, camera), `drawn/` (111 motifs, one file each), `places/` (41 places), `props/` (34 small things), the kits they share (`colours.js`: how a thing looks in each theme, by day and by night; `shapes.js`, `random.js`, and the `*-kit.jsx` files: nature, trees, mosques, patterns, rooms, towns), `Story.jsx` (counter, ranking, progress bar), `body.js` (the skeleton: proportions, joints, reach, walking cycles without sliding, the 61 actions and their chains) + `figures.jsx` (drawing them: heads, headwear, robes that fall from the body, hands, props), `Words.jsx` (word-by-word reveal, gold, verse mode), `SourceCard.jsx`, `themes.json` (51 palettes), `catalog.json` (names), `Gallery.jsx` (a check sheet).
- `scripts/`: `install.mjs`, `setup.mjs`, `gate.mjs` (the source gate), `ideas.mjs` (ideas fetched live: sahih or hasan hadith and verses, by round and topic), `sources.mjs` (fetches a verse from alquran.cloud or a hadith with its grade from HadeethEnc.com into `<folder>/.nammy4u/sources/`, and checks the plan's words against it, and meaning lines against التفسير الميسر or HadeethEnc's explanation), `analyze.mjs` (phrases and times from the voice's pauses), `render.mjs` (voice levelling, ambience and scene sounds from noise, render, cover, checks), `lib/common.mjs`.
- Used on the user's computer, not shipped here: Node.js, Remotion and React (npm), FFmpeg, and the Amiri and Lora fonts loaded from Google Fonts at render time.

## 9. Limits to say plainly when they matter
- With the speech model each word shows when it is said. Without it, timing comes from the voice's pauses: words inside a phrase are spread by their length, so a word may lead or lag a little.
- A hadith is checked against HadeethEnc.com only (its grade is that site's); one not there needs a link the user gives. The check compares letters, not harakat. Claude is not a scholar: a disputed matter goes to people of knowledge.
- The source check needs internet; offline, a verse or a hadith cannot be rendered.
- The first render needs internet (the engine, its browser and the fonts).
- Remotion is free for individuals and companies of up to 3 people; a bigger company needs a Remotion company licence (remotion.dev/license).
