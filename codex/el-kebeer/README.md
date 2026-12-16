<div dir="rtl" lang="ar">

# الكبير (El Kebeer) لكودكس

## بيعمل إيه؟

سكيل للشغل اللي فيه خطوات كتير.
بياخد الكلام زي ما هو (عربي، فويس، إنجليزي) ويحوله لمهام واضحة بالإنجليزي: الهدف، المدخلات، ويعتبر خلص لما. وبعدين يوزع الشغل: الموديلات الرخيصة تقرا وتلخص وتنفذ، والموديل الكبير يفكر ويقرر ويشيك في الآخر.

## لمين وامتى تستخدمه؟

للمطور اللي بيشتغل مع كودكس على طلب فيه أجزاء مستقلة: قراءة ملفات ولوجات، بحث، تلخيص، أو تعديل في أكتر من ملف. ينفع للكلام المصري العادي أو تفريغ فويس مكتوب، والرد بيكون بلغة المستخدم.

ما يحتاجش وكلاء فرعيين لسؤال بسيط أو تعديل سريع في ملف قصير. القرارات الصعبة، الأمان، والحكم النهائي يفضلوا عند الموديل الرئيسي، أو يستعين بـ <code dir="ltr">architect</code> في الجزء الصعب.

## بيشتغل إزاي؟

1. **يوضح الطلب:** يحوله في صمت لمهام بالإنجليزي فيها <code dir="ltr">Goal</code> و<code dir="ltr">Inputs</code> و<code dir="ltr">Done when</code>، من غير ما يغير أسماء أو أرقام أو مسارات. يسأل لو التخمين ممكن يكلف فلوس، يمسح بيانات، يبعت لناس، أو يضر الأمان.
2. **يفرز الشغل:** الصغير يعمله بنفسه، والكبير اللي ينفع يتقسم يوزعه، والقرار الصعب يفضل عند الموديل الرئيسي.
3. **يختار مين يعمل إيه:** <code dir="ltr">scout</code> للقراءة والبحث والاستخراج والتلخيص؛ <code dir="ltr">builder</code> للكود المتوسط والاختبارات والمسودات والمراجعة؛ والموديل الرئيسي للتخطيط والقرار وتجميع النتيجة، مع <code dir="ltr">architect</code> عند الحاجة. الشغل المستقل في القراءة ينفع يتعمل بالتوازي؛ وكيلين ما يعدلوش نفس الملف في نفس الوقت.
4. **يصعّد عند الحاجة:** السلم هو <code dir="ltr">scout → builder → main</code>. لو النتيجة ما حققتش شرط الانتهاء أو رجعت <code dir="ltr">NOT FOUND</code>، يعيد الجزء مرة في المستوى اللي بعده بطلب أوضح؛ ولو لسه ما نفعش، يمسكه الموديل الرئيسي. أقصى حد محاولتين إعادة، من غير لف مفتوح.
5. **يراجع النتيجة:** يشغل الكود أو الاختبارات المناسبة، يراجع الحقائق على مصادرها، ويعمل المراجعة النهائية قبل الرد.
6. **يقلل الكلام والشغل الزايد:** يدي كل وكيل مهمة محددة، سياق كفاية، صيغة رد وحد أقصى للطول؛ ويدور الأول بدل ما يقرا كل حاجة أو يعيد نفس القراءة.

### مثال توضيحي

قبل:

> بص على ملف README.md ورتّب العناوين من غير ما تغيّر الكلام.

بعد، كمهمة إنجليزي قابلة للتنفيذ:

<div dir="ltr">

```text
Goal: Format the headings in README.md without changing the wording.
Inputs: README.md.
Done when: The headings use valid Markdown and the original wording is unchanged.
```

</div>

ده مثال صغير؛ حسب الفرز، الموديل الرئيسي يعمله بنفسه من غير وكلاء فرعيين.

## التركيب

1. من جذر الريبو، انسخ ملف السكيل لمكانه:

   <div dir="ltr">

   ```sh
   mkdir -p ~/.agents/skills/el-kebeer
   cp -R codex/el-kebeer/SKILL.md codex/el-kebeer/TOKEN-HABITS.md codex/el-kebeer/references codex/el-kebeer/scripts ~/.agents/skills/el-kebeer/
   ```

   </div>

2. راجع قوالب الإعدادات في [config](config/). لو عندك إعدادات موجودة، ادمج القيم اللي محتاجها بدل ما تستبدل الملف كله. المسارات المقصودة هي:

   <div dir="ltr">

   | الملف في فولدر السكيل | مكانه على جهازك |
   | --- | --- |
   | [<code dir="ltr">config/config.toml</code>](config/config.toml) | <code dir="ltr">~/.codex/config.toml</code> |
   | [<code dir="ltr">config/cheap.config.toml</code>](config/cheap.config.toml) | <code dir="ltr">~/.codex/cheap.config.toml</code> |
   | [<code dir="ltr">config/daily.config.toml</code>](config/daily.config.toml) | <code dir="ltr">~/.codex/daily.config.toml</code> |
   | [<code dir="ltr">config/deep.config.toml</code>](config/deep.config.toml) | <code dir="ltr">~/.codex/deep.config.toml</code> |
   | [<code dir="ltr">config/agents/scout.toml</code>](config/agents/scout.toml) | <code dir="ltr">~/.codex/agents/scout.toml</code> |
   | [<code dir="ltr">config/agents/builder.toml</code>](config/agents/builder.toml) | <code dir="ltr">~/.codex/agents/builder.toml</code> |
   | [<code dir="ltr">config/agents/architect.toml</code>](config/agents/architect.toml) | <code dir="ltr">~/.codex/agents/architect.toml</code> |

   </div>

   ملفات <code dir="ltr">cheap</code> و<code dir="ltr">daily</code> و<code dir="ltr">deep</code> فيها اختيارات للموديل ومجهود التفكير. نسخ <code dir="ltr">SKILL.md</code> لوحده ما بينقلش قوالب الإعدادات أو ملفات الوكلاء.

3. بعد كده ناديه بـ <code dir="ltr">$el-kebeer</code>.


### الموديلات المكتوبة في القوالب

<div dir="ltr">

| الدور | الموديل | مجهود التفكير |
| --- | --- | --- |
| الرئيسي في <code dir="ltr">config.toml</code> | <code dir="ltr">gpt-6.2-sol</code> | <code dir="ltr">low</code> |
| <code dir="ltr">scout</code> | <code dir="ltr">gpt-6-luna</code> | <code dir="ltr">high</code> |
| <code dir="ltr">builder</code> | <code dir="ltr">gpt-6.2-sol</code> | <code dir="ltr">low</code> |
| <code dir="ltr">architect</code> | <code dir="ltr">gpt-6.2-astra</code> | <code dir="ltr">high</code> |

</div>

دي قيم القوالب الموجودة، مش ضمان إن كل موديل متاح في خطتك.

## المراجع والسكريبتات

فولدر السكيل فيه مراجع بتتقرا عند الحاجة بس: [Laravel](references/laravel.md)، [Flutter](references/flutter.md)، [DevOps](references/devops.md)، [SEO](references/seo.md)، و[بناء الأدوات و MCP](references/tool-builder.md). ومعاها سكريبتين: [<code dir="ltr">kb-run.sh</code>](scripts/kb-run.sh) بيشغّل أمر مخرجاته كتير ويرجّع سطور الخطأ وآخر كام سطر بس، و[<code dir="ltr">mcp-template.mjs</code>](scripts/mcp-template.mjs) قالب MCP في ملف واحد من غير مكتبات. السكريبتات محتاجة <code dir="ltr">bash</code> و <code dir="ltr">Node 18+</code>.

## عادات لتقليل التوكنز

- ابدأ بمجهود تفكير قليل، وارفعه للجزء اللي فشل بس.
- ادي مسارات الملفات ونطاق السطور، واطلب البحث الأول بدل فحص الريبو كله.
- اطلب ملخصات قصيرة، وخلي كل وكيل في مهمة محددة. اجمع المهام الصغيرة المتشابهة بدل تشغيل وكلاء كتير.
- ما تعيدش قراءة نفس الملف؛ احتفظ بالملخص وسياق قصير للشغل اللي بعده.
- افتح جلسة جديدة للموضوع المختلف، وخلي <code dir="ltr">AGENTS.md</code> قصير وحط الشغل النادر في سكيلز.
- شغل الاختبارات المرتبطة بالتغيير، واطلب إظهار الفشل بدل مخرجات طويلة.

التفاصيل في [SKILL.md](SKILL.md) و[TOKEN-HABITS.md](TOKEN-HABITS.md).

## حدود لازم تعرفها

- السكيل تعليمات لكودكس، مش برنامج بينفذ توزيع الموديلات بنفسه. تشغيل الوكلاء واستخدام الإعدادات بيعتمدوا على دعم الأداة.
- أسماء الموديلات وتوافق الإعدادات بيعتمدوا على خطتك ونسخة الأداة. الملفات مش متجربة على كل إصدار.
- تقليل التوكنز هدف، مش نتيجة مضمونة؛ مفيش قياس منشور للتوفير في الملفات دي. الوكلاء الفرعيين نفسهم ليهم تكلفة، عشان كده الشغل الصغير يتعمل مباشرة.

</div>

<div dir="ltr" lang="en">

# El Kebeer for Codex

## What it does

A skill for work with many steps.
It takes a request as it comes (Egyptian Arabic, a voice-note transcript, or English) and turns it into clear English tasks: goal, inputs, done when. Then it routes the work: cheap models read, summarize and execute; the main model plans, decides and checks the result.

## Who it is for and when to use it

For developers using Codex on a request with independent parts: reading files and logs, research, summaries, or changes across several files. It accepts casual Egyptian Arabic or a written voice-note transcript, and replies in the user's language.

A simple question or quick edit in a short file does not need subagents. Difficult decisions, security, and final judgment stay with the main model, which can use `architect` for the hard part.

## How it works

1. **Clarify the request:** silently rewrite it as English tasks with `Goal`, `Inputs`, and `Done when`, preserving names, numbers, and paths. Ask when a guess could cost money, delete data, message people, or harm security.
2. **Triage the work:** do small tasks directly, delegate large work that can be split, and keep hard decisions with the main model.
3. **Choose the role:** use `scout` for reading, search, extraction, and summaries; `builder` for moderate code, tests, drafts, and reviews; and the main model for planning, decisions, and assembly, with `architect` when needed. Independent reading can run in parallel; two agents must not edit the same file at once.
4. **Escalate when needed:** follow `scout → builder → main`. If the result misses its completion condition or returns `NOT FOUND`, retry that part once at the next level with a clearer request. If it still fails, the main model takes over. Allow at most two retries, without an open-ended loop.
5. **Check the result:** run relevant code or tests, check facts against their sources, and complete the final review before replying.
6. **Keep work and output focused:** give each agent a narrow job, enough context, an output format, and a length limit. Search first instead of reading everything or repeating a read.

### Example

Before:

<div dir="rtl" lang="ar">

> بص على ملف README.md ورتّب العناوين من غير ما تغيّر الكلام.

</div>

After, as an executable English task:

```text
Goal: Format the headings in README.md without changing the wording.
Inputs: README.md.
Done when: The headings use valid Markdown and the original wording is unchanged.
```

This is a small example: triage keeps it with the main model, without subagents.

## Install

1. From the repository root, copy the skill file into its destination:

   ```sh
   mkdir -p ~/.agents/skills/el-kebeer
   cp -R codex/el-kebeer/SKILL.md codex/el-kebeer/TOKEN-HABITS.md codex/el-kebeer/references codex/el-kebeer/scripts ~/.agents/skills/el-kebeer/
   ```

2. Review the templates in [config](config/). If you already have configuration, merge the values you need rather than replacing the whole file. The intended paths are:

   | File in the skill directory | Destination on your machine |
   | --- | --- |
   | [<code dir="ltr">config/config.toml</code>](config/config.toml) | `~/.codex/config.toml` |
   | [<code dir="ltr">config/cheap.config.toml</code>](config/cheap.config.toml) | `~/.codex/cheap.config.toml` |
   | [<code dir="ltr">config/daily.config.toml</code>](config/daily.config.toml) | `~/.codex/daily.config.toml` |
   | [<code dir="ltr">config/deep.config.toml</code>](config/deep.config.toml) | `~/.codex/deep.config.toml` |
   | [<code dir="ltr">config/agents/scout.toml</code>](config/agents/scout.toml) | `~/.codex/agents/scout.toml` |
   | [<code dir="ltr">config/agents/builder.toml</code>](config/agents/builder.toml) | `~/.codex/agents/builder.toml` |
   | [<code dir="ltr">config/agents/architect.toml</code>](config/agents/architect.toml) | `~/.codex/agents/architect.toml` |

   The `cheap`, `daily`, and `deep` files contain model and reasoning-effort choices. Copying `SKILL.md` alone does not install configuration templates or agent files.

3. Then call it with `$el-kebeer`.


### Models named in the templates

| Role | Model | Reasoning effort |
| --- | --- | --- |
| Main model in `config.toml` | `gpt-6.2-sol` | `low` |
| `scout` | `gpt-6-luna` | `high` |
| `builder` | `gpt-6.2-sol` | `low` |
| `architect` | `gpt-6.2-astra` | `high` |

These are the values in the included templates, not a guarantee that your plan has every model.

## References and scripts

The skill folder has references that are read only when needed: [Laravel](references/laravel.md), [Flutter](references/flutter.md), [DevOps](references/devops.md), [SEO](references/seo.md), and [building tools and MCP servers](references/tool-builder.md). It also has two scripts: [`kb-run.sh`](scripts/kb-run.sh) runs a noisy command and returns only the error lines and a short tail, and [`mcp-template.mjs`](scripts/mcp-template.mjs) is a single-file MCP server template with no dependencies. The scripts need `bash` and Node 18+.

## Token-saving habits

- Start with low reasoning effort and raise it only for the part that failed.
- Supply file paths and line ranges. Ask for a search before scanning the whole repository.
- Ask for short summaries and give each agent one narrow job. Batch similar small tasks instead of starting many agents.
- Do not reread the same file; keep its summary and a short context packet for later work.
- Start a new session for an unrelated topic. Keep `AGENTS.md` short and put rare workflows in skills.
- Run the tests relevant to the change and request failures instead of lengthy output.

See [SKILL.md](SKILL.md) and [TOKEN-HABITS.md](TOKEN-HABITS.md) for the instructions.

## Known limits

- The skill is a set of instructions for Codex, not a program that performs model routing itself. Agent execution and configuration depend on tool support.
- Model names and configuration compatibility depend on your plan and tool version. These files have not been tested on every version.
- Saving tokens is a goal, not a guaranteed result; these files contain no published measurement of savings. Subagents have overhead, so small tasks should be done directly.

</div>
