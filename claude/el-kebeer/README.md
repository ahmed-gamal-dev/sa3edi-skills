<div dir="rtl" lang="ar">

# الكبير (El Kebeer) — Claude Code

سكيل للشغل اللي فيه خطوات كتير. بياخد الكلام زي ما هو (عربي، فويس، إنجليزي) ويحوله لمهام واضحة بالإنجليزي: الهدف، المدخلات، ويعتبر خلص لما. وبعدين يوزع الشغل: الموديلات الرخيصة تقرا وتلخص وتنفذ، والموديل الكبير يفكر ويقرر ويشيك في الآخر.

السكيل عبارة عن [ملف تعليمات](SKILL.md) ينظم طريقة شغل الموديل الرئيسي والوكلاء الفرعيين، مع الاهتمام باستخدام التوكنز.

## مناسب لمين وإمتى تستخدمه؟

- لو بتشتغل بطلبات فيها خطوات كتير، ملفات طويلة، أو أجزاء مستقلة ممكن تتوزع على وكلاء.
- لو بتكتب بالمصري أو بالإنجليزي، أو بتبعت نص مفرّغ من فويس محتاج يتحول لمهام واضحة.
- لو محتاج تقلل القراءة المتكررة وتحدد حجم ردود الوكلاء.

السؤال البسيط، الملف القصير، والتعديل السريع يتعملوا مباشرة من الموديل الرئيسي، من غير وكلاء. قرارات المعمارية، المشاكل الصعبة، الأمان، والحكم النهائي تفضل مع الموديل الرئيسي.

## التركيب والاستخدام

شغّل الأوامر دي من جذر الريبو:

<div dir="ltr">

```sh
mkdir -p ~/.claude/skills/el-kebeer
cp claude/el-kebeer/SKILL.md ~/.claude/skills/el-kebeer/SKILL.md
```

</div>

بعد كده ناديه بالاسم <code dir="ltr">/el-kebeer</code>، أو سيب الموديل يختاره لوحده لما الطلب يبقى فيه خطوات كتير.

الرد للمستخدم يفضل بلغته. الكود، أسماء الملفات، والأوامر تفضل بالإنجليزي.

## طريقة الشغل في ست خطوات

1. **توضيح الطلب:** يحوّل الكلام داخليًا لمهام بالإنجليزي، وكل مهمة لها هدف، مدخلات، وشرط واضح يثبت إنها خلصت. يحافظ على الأسماء والأرقام والتواريخ والمسارات زي ما هي. لو التخمين ممكن يسبب تكلفة، حذف بيانات، مراسلة ناس، أو مشكلة أمان، يسأل سؤال قصير الأول.
2. **تقييم حجم كل مهمة:** ينفذ الشغل الصغير بنفسه، ويوزع الأجزاء المستقلة من الشغل الكبير، ويحتفظ بالتفكير الصعب والقرار النهائي للموديل الرئيسي.
3. **اختيار الموديل:** يبدأ بأقل مستوى مناسب. <code dir="ltr">haiku</code> للقراءة، البحث في الملفات والويب، استخراج البيانات، التلخيص، التصنيف، إعادة التنسيق، والترجمة. <code dir="ltr">sonnet</code> للمسودات، الكود متوسط الصعوبة، الاختبارات، المقارنات، ومراجعة شغل غيره. الموديل الرئيسي للتخطيط، القرارات النهائية، دمج النتائج، الكود الحساس أمنيًا، وأصعب الأجزاء. التعليمات بتطلب استخدام أداة <code dir="ltr">Agent</code> مع معامل <code dir="ltr">model</code>، وتشغيل الوكلاء المستقلين بالتوازي من غير تعديل نفس الملفات.
4. **التصعيد عند الحاجة:** الترتيب هو <code dir="ltr">haiku</code> ثم <code dir="ltr">sonnet</code> ثم الموديل الرئيسي. لو النتيجة ما حققتش شرط الانتهاء، أو الوكيل رد <code dir="ltr">NOT FOUND</code> أو كان مش متأكد، يعيد المهمة مرة واحدة في المستوى الأعلى بطلب أوضح وسبب الفشل؛ لو لسه فاشلة، يعملها الموديل الرئيسي. السكيل بيحدد حد أقصى محاولتين إعادة لكل جزء، من غير تكرار مفتوح.
5. **المراجعة:** كل وكيل ياخد سياق قصير، مهمة واحدة محددة، شرط انتهاء، شكل رد وحجم أقصى، ومصدر لكل معلومة، مع طلب إنه يوقف عند حدود المهمة. الموديل الرئيسي يشغّل الكود أو الاختبارات المناسبة، ويراجع عينة من المعلومات مقابل مصادرها، ويدمج النتائج ويعمل المراجعة النهائية.
6. **تنظيم التوكنز:** يبحث الأول ويقرأ الأسطر المطلوبة، ويستفيد من ملخصات الوكلاء بدل إعادة قراءة نفس الملفات. يخلي الردود قصيرة، ويجمع المهام الصغيرة من نفس المستوى في طلب واحد. للشغل الكبير يكتب خطة قصيرة في ملف. بين المواضيع المختلفة يختصر السياق أو يبدأ جلسة جديدة، ويحفظ القواعد المستمرة في <code dir="ltr">CLAUDE.md</code>.

## مثال توضيحي

الطلب:

> بص على ملف README.md ورتّب العناوين من غير ما تغيّر الكلام.

صياغته الداخلية بالإنجليزي:

<div dir="ltr">

```text
Goal: Format the headings in README.md without changing the wording.
Inputs: README.md.
Done when: The headings use valid Markdown and the original wording is unchanged.
```

</div>

المثال ده تعديل صغير، فالموديل الرئيسي يعمله مباشرة من غير وكلاء.

## حدود الاستخدام

- الملف بيدي تعليمات لتوزيع الشغل؛ تنفيذ التوزيع بيعتمد على الموديل والأدوات المتاحة، ومش أداة توجيه آلي مستقلة.
- إتاحة أسماء الموديلات وأداة <code dir="ltr">Agent</code> بتعتمد على الخطة ونسخة الأداة. السكيل ما اتجربش على كل نسخة.
- تقليل استهلاك التوكنز هدف للتعليمات. مفيش قياسات مقارنة منشورة هنا أو نسبة توفير مضمونة.
- الوكلاء حسب التعليمات ما بيعتمدوش على إنهم شايفين المحادثة أو تاريخها؛ لازم يوصلهم السياق المطلوب مع المهمة.

</div>

<div dir="ltr" lang="en">

# El Kebeer — Claude Code

A skill for work with many steps. It turns Egyptian Arabic, voice-note transcripts, or English into clear English tasks with a goal, inputs, and a done-when condition, then assigns routine work to cheaper models while the main model plans, decides, and checks the result.

The skill is an [instruction file](SKILL.md) that organizes how the main model and subagents work, with attention to token use.

## Who it is for and when to use it

- Requests with many steps, long files, or independent pieces that can be assigned to subagents.
- Egyptian Arabic, English, or voice-note transcripts that need to become clear tasks.
- Work where repeated reading and the length of subagent responses need limits.

The main model handles simple questions, short files, and quick edits directly, without subagents. Architecture decisions, difficult bugs, security, and final judgment stay with the main model.

## Install and use

Run these commands from the repository root:

```sh
mkdir -p ~/.claude/skills/el-kebeer
cp claude/el-kebeer/SKILL.md ~/.claude/skills/el-kebeer/SKILL.md
```

Then call it by name (`/el-kebeer`), or let the model pick it up when a request has several steps.

Replies stay in the user's language. Code, file names, and commands stay in English.

## How it works in six steps

1. **Clarify the request:** Silently turn the request into English tasks, each with a goal, inputs, and a checkable done-when condition. Preserve names, numbers, dates, and paths. Ask one short question first if a wrong guess could spend money, delete data, message people, or affect security.
2. **Triage each task:** Handle small tasks directly, assign independent pieces of large tasks to subagents, and keep difficult reasoning and final decisions in the main model.
3. **Choose the model:** Start at the lowest suitable level. Use `haiku` for reading, file and web searches, extraction, summaries, classification, reformatting, and translation. Use `sonnet` for drafts, moderate code, tests, comparisons, and reviewing others' work. Keep planning, final decisions, merging results, security-sensitive code, and the hardest pieces in the main model. The instructions call for the `Agent` tool with its `model` parameter, and independent subagents running in parallel without editing the same files.
4. **Escalate when needed:** The order is `haiku`, then `sonnet`, then the main model. If a result fails its done-when check, says `NOT FOUND`, or is uncertain, retry once at the next level with a sharper prompt and the failure reason; if it still fails, the main model handles it. The skill caps retries at two per piece, with no open-ended loop.
5. **Check the result:** Give each subagent brief context, one narrow task, a done-when condition, an output format and size limit, sources for claims, and a rule to stop at the task boundary. The main model runs the code or relevant tests, spot-checks facts against sources, merges the results, and performs the final check.
6. **Manage token use:** Search first and read the required lines. Reuse subagent summaries instead of rereading the same files. Keep responses short and batch small tasks at the same level into one request. For large work, write a short plan file. Compact the context or start a fresh session between unrelated topics, and keep lasting rules in `CLAUDE.md`.

## Illustrative example

Request:

<div dir="rtl" lang="ar">

> بص على ملف README.md ورتّب العناوين من غير ما تغيّر الكلام.

</div>

Internal English task:

```text
Goal: Format the headings in README.md without changing the wording.
Inputs: README.md.
Done when: The headings use valid Markdown and the original wording is unchanged.
```

This example is a small edit, so the main model handles it directly without subagents.

## Limits

- The file gives instructions for assigning work. Execution depends on the model and available tools; it is not a separate automated routing tool.
- Model names and availability of the `Agent` tool depend on the plan and tool version. The skill has not been tested with every version.
- Lower token use is an aim of the instructions. There are no published benchmark measurements here or guaranteed savings.
- Under these instructions, subagents do not rely on access to the conversation or its history; include the context they need with each task.

</div>
