# nammy4u-reminder

A free Claude Code skill that turns a voice recording and its text into a vertical Islamic reminder video with Arabic motion graphics, ready for Reels, TikTok and Shorts.

[العربية](#بالعربية) · [Product page](https://www.nammy4u.com/en/products/nammy4u-reminder-e2922b) · [Video walkthrough (Arabic)](https://www.youtube.com/watch?v=VAcXkn1qwVs)

![Three sample videos made with the skill](media/demo.gif)

## What it does

- **Input:** your voice recording, the text, and its source. With no recording or text yet, it suggests ideas from sourced hadith and verses and drafts the narration for you to record.
- **Output:** a 1080×1920 MP4 (or 16:9 or 1:1), a cover image, and a description file with the full text and its source.
- **Arabic first:** words appear one by one with the voice, right to left, with joined letters and harakat.
- **Drawn in code:** 51 colour themes, 111 motifs, 41 places and 30 characters with 61 movements, built with Remotion and SVG.

## How it handles religious text

- Verses are checked against the Tanzil text through alquran.cloud, and hadith against HadeethEnc.com.
- It will not build a hadith video without a source, or one whose grade is not sahih or hasan.
- It never depicts Allah, the prophets, the companions or the angels. People are faceless silhouettes.
- There is no music, only a soft ambient sound under the voice.

The check compares text. It does not replace asking a scholar.

## Install

You need [Claude Code](https://code.claude.com), Node.js 20 or newer, and FFmpeg. The first setup downloads about 350 MB.

```
claude plugin marketplace add HaniOmar57/nammy4u-reminder
claude plugin install nammy4u-reminder@nammy4u
```

Then open Claude Code in an empty folder, add your voice file, and write:

> سوي فيديو تذكير من هذا الصوت والنص

Claude shows you the plan first and renders only after you approve it. It replies in your language.

## Licence

Free to use, including for business and client videos, and the videos you make are yours. The skill itself may not be republished, resold or renamed. See [LICENSE.md](LICENSE.md).

Remotion has [its own licence](https://remotion.dev/license): free for individuals and companies of up to 3 people.

This is an independent project, not affiliated with Anthropic or Remotion.

---

## بالعربية

<div dir="rtl">

مهارة مجانية لـ Claude Code تحوّل صوتك ونصّك إلى فيديو تذكير ديني عمودي بالموشن جرافيك، جاهز للريلز وتيك توك والشورتس.

**ماذا تعطيها؟** تسجيلًا صوتيًّا ونصّه ومصدره. وإن لم يكن عندك نصّ، تقترح عليك أفكارًا من آيات وأحاديث بمصادرها، وتجهّز لك نصّ التعليق لتسجّله.

**ماذا تعطيك؟** فيديو وغلافًا وملف وصف فيه النصّ كاملًا ومصدره.

**كيف تتعامل مع النصّ الديني؟**

- تطابق الآية مع نصّ Tanzil، والحديث ودرجته مع موسوعة الأحاديث النبوية HadeethEnc.com.
- لا تصنع فيديو لحديث بلا مصدر، ولا لحديث ليس صحيحًا أو حسنًا.
- لا تصوّر الله سبحانه ولا الأنبياء ولا الصحابة ولا الملائكة، والشخصيات بلا ملامح.
- بلا موسيقى.

المطابقة للنصّ فقط، ولا تغني عن سؤال أهل العلم.

**التثبيت:** تحتاج Claude Code وNode.js 20 أو أحدث وFFmpeg. نفّذ الأمرين أعلاه، ثم افتح Claude Code في مجلد فارغ، وضع ملف الصوت، واكتب: «سوي فيديو تذكير من هذا الصوت والنص».

[صفحة المهارة على نَمّي](https://www.nammy4u.com/ar/products/nammy4u-reminder-e2922b)

</div>
