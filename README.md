<div dir="rtl" lang="ar">

# Sa3edi Skills | صعيدي سكيلز

سكيلز عملية لتنظيم شغل البرمجة مع كلود كود وكودكس، وتقليل التوكنز اللي ملهاش لازمة.

## ليه الريبو ده موجود؟

أنا مطور سوفتوير من نجع حمادي. سكيلز بستخدمها في شغلي مع كلود كود وكودكس. بشاركها هنا من غير مقابل، ومن استخدام يومي فعلي، عشان الطلب يبقى أوضح والشغل اللي بيتكرر ما يستهلكش توكنز على الفاضي.

## السكيلز الموجودة

| السكيل | بتعمل إيه؟ | كلود كود | كودكس |
| --- | --- | --- | --- |
| الكبير | بيحوّل الطلب لمهام واضحة، يفلتر مخرجات الأدوات من المصدر، يوزّع الشغل حسب صعوبته، ويبني سكريبت أو MCP للشغل المتكرر. فيه مراجع لـ Laravel و Flutter و DevOps و SEO. | [دليل كلود](claude/el-kebeer/README.md) | [دليل كودكس](codex/el-kebeer/README.md) |
| My Team | بيختار عضوًا واحدًا لكل محادثة ويلتزم بدوره ومهامه وحدوده. | [دليل كلود](claude/my-team/README.md) | [دليل كودكس](codex/my-team/README.md) |

عشان تضيف سكيل، اعمل فولدر مصدر باسمها تحت <code dir="ltr">claude/</code> أو <code dir="ltr">codex/</code> حسب الأداة، وحط فيه <code dir="ltr">SKILL.md</code> و<code dir="ltr">README.md</code>، وبعدين ضيف صف للجدول. لو السكيل جزء من إعدادات الريبو نفسه، ضيف نسخة المشروع في مسار الأداة المناسب.

## تبدأ إزاي؟

### كلود كود — ٣ خطوات

1. افتح الطرفية من جذر الريبو، بحيث تلاقي فولدرَي <code dir="ltr">claude/</code> و<code dir="ltr">codex/</code>.
2. انسخ فولدر السكيل بالأوامر دي:

   <div dir="ltr">

   ```sh
   mkdir -p ~/.claude/skills
   cp -R claude/el-kebeer ~/.claude/skills/
   ```

   </div>

3. بعد كده ناديه بالاسم <code dir="ltr">/el-kebeer</code>، أو سيب الموديل يختاره لوحده لما الطلب يبقى فيه خطوات كتير.

### كودكس — ٣ خطوات

1. افتح الطرفية من جذر الريبو، بحيث تلاقي فولدرَي <code dir="ltr">claude/</code> و<code dir="ltr">codex/</code>.
2. انسخ فولدر السكيل بالأوامر دي:

   <div dir="ltr">

   ```sh
   mkdir -p ~/.agents/skills/el-kebeer
   cp -R codex/el-kebeer/SKILL.md codex/el-kebeer/TOKEN-HABITS.md codex/el-kebeer/references codex/el-kebeer/scripts ~/.agents/skills/el-kebeer/
   ```

   </div>

3. ناديه بـ <code dir="ltr">$el-kebeer</code>. لو هتستخدم إعدادات النماذج والوكلاء المرفقة، راجع [دليل كودكس](codex/el-kebeer/README.md) لتركيبها بشكل منفصل؛ نسخ <code dir="ltr">SKILL.md</code> لوحده مش بينسخ ملفات الإعدادات.

### My Team — تثبيت داخل المشروع

انسخ نسخة الأداة المناسبة إلى جذر الريبو اللي عايز تفعّل فيه اختيار أعضاء الفريق. الأوامر دي بتثبت السكيل في الريبو الحالي، مش في مجلد المستخدم:

<div dir="ltr">

```sh
mkdir -p .claude/skills/my-team
cp claude/my-team/SKILL.md .claude/skills/my-team/SKILL.md

mkdir -p .agents/skills/my-team
cp codex/my-team/SKILL.md .agents/skills/my-team/SKILL.md
```

</div>

لو بتثبتها في ريبو تاني، شغّل الأوامر من جذر الريبو المستهدف واستخدم مسار ملفات المصدر في نسخة `sa3edi-skills`. لو ملف الوجهة موجود، اسأل قبل استبداله. السكيل بتجهّز تعليمات الفريق داخل الريبو بعد الموافقة، وقواعدها الدائمة موجودة في `SKILL.md`.

## شكل الريبو

<div dir="ltr">

```text
sa3edi-skills/
├── README.md
├── .agents/
│   └── skills/my-team/SKILL.md
├── .claude/
│   └── skills/my-team/SKILL.md
├── .github/
│   └── copilot-instructions.md
├── AGENTS.md
├── CLAUDE.md
├── claude/
│   ├── el-kebeer/
│   │   ├── README.md
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   ├── laravel.md
│   │   │   ├── flutter.md
│   │   │   ├── devops.md
│   │   │   ├── seo.md
│   │   │   ├── tool-builder.md
│   │   │   └── session.md
│   │   └── scripts/
│   │       ├── kb-run.sh
│   │       ├── kb-usage.mjs
│   │       ├── mcp-template.mjs
│   │       └── guard-read.mjs
│   └── my-team/
│       ├── README.md
│       └── SKILL.md
├── codex/
│   ├── el-kebeer/
│   │   ├── README.md
│   │   ├── SKILL.md
│   │   ├── TOKEN-HABITS.md
│   │   ├── references/        (laravel, flutter, devops, seo, tool-builder)
│   │   ├── scripts/           (kb-run.sh, mcp-template.mjs)
│   │   └── config/
│   │       ├── config.toml
│   │       ├── cheap.config.toml
│   │       ├── daily.config.toml
│   │       ├── deep.config.toml
│   │       └── agents/
│   │           ├── scout.toml
│   │           ├── builder.toml
│   │           └── architect.toml
│   └── my-team/
│       ├── README.md
│       └── SKILL.md
└── tests/
    └── run.sh
```

</div>

## أسئلة سريعة

### يعني إيه سكيل؟

ملف <code dir="ltr">SKILL.md</code> فيه وصف وتعليمات للأداة تتبعها لما تستخدمه. مش برنامج بينفّذ الخطوات أو بيفرض توزيع الشغل لوحده.

### بتشتغل على كلود كود وكودكس؟

الكبير ليه نسخة لكل أداة. استخدم النسخة المناسبة، وراجع حدود التوافق في دليلها.

### هتوفّر توكنز؟

ده الهدف، مش ضمان. التعليمات بتقلّل القراءة المتكررة والسياق والردود الطويلة، لكن الوكلاء والمحاولات الإضافية ممكن يزوّدوا الاستهلاك. مفيش قياسات منشورة في الريبو تثبت نسبة توفير.

### أقول ملاحظاتي إزاي؟

افتح Issue في الريبو أو ابعت Pull Request. اذكر الأداة، والموديل، وإصدار الأداة، والطلب اللي جرّبته، والنتيجة اللي كنت مستنيها واللي حصلت فعلًا.

## المساهمة

التصحيحات وتحسين التعليمات وإضافة سكيلز جديدة كلها مساهمات مفيدة. خلّي التغيير محدد، واربط كل سكيل بملفاتها الفعلية، وحافظ على نفس المعنى بالعربي والإنجليزي. لو جرّبت التغيير، اذكر الأداة وإصدارها واللي اتأكدت منه.

</div>

<div dir="ltr" lang="en">

# Sa3edi Skills

Practical skills for organizing coding work with Claude Code and Codex and reducing unnecessary token use.

## Why this repo exists

I'm a software developer from Nag Hammadi. These are skills I use in my work with Claude Code and Codex. I share them here at no charge, based on actual daily use, to make requests clearer and reduce tokens spent on repetitive work.

## Available skills

| Skill | What it does | Claude Code | Codex |
| --- | --- | --- | --- |
| El Kebeer | Turns requests into clear tasks, filters tool output at the source, routes work by difficulty, and builds a script or MCP server for repeated work. Has references for Laravel, Flutter, DevOps, and SEO. | [Claude guide](claude/el-kebeer/README.md) | [Codex guide](codex/el-kebeer/README.md) |
| My Team | Selects one team member per conversation and enforces their role, duties, and boundaries. | [Claude guide](claude/my-team/README.md) | [Codex guide](codex/my-team/README.md) |

To add a skill, create a source folder under `claude/` or `codex/` for the relevant tool, include `SKILL.md` and `README.md`, then add a row to the table. If the skill is part of this repository's own setup, also add the project-local installation copy.

## Quick start

### Claude Code — 3 steps

1. Open a terminal at the repository root, where the `claude/` and `codex/` folders are present.
2. Copy the skill folder:

   ```sh
   mkdir -p ~/.claude/skills
   cp -R claude/el-kebeer ~/.claude/skills/
   ```

3. Then call it by name (`/el-kebeer`), or let the model pick it up when a request has several steps.

### Codex — 3 steps

1. Open a terminal at the repository root, where the `claude/` and `codex/` folders are present.
2. Copy the skill folder:

   ```sh
   mkdir -p ~/.agents/skills/el-kebeer
   cp -R codex/el-kebeer/SKILL.md codex/el-kebeer/TOKEN-HABITS.md codex/el-kebeer/references codex/el-kebeer/scripts ~/.agents/skills/el-kebeer/
   ```

3. Invoke it with `$el-kebeer`. To use the supplied model and agent settings, follow the [Codex guide](codex/el-kebeer/README.md) to install them separately; copying `SKILL.md` alone does not copy the configuration files.

### My Team — project-local install

Copy the tool-specific source into the repository where you want team-member selection. These commands install into this repository, not the user's home directory:

```sh
mkdir -p .claude/skills/my-team
cp claude/my-team/SKILL.md .claude/skills/my-team/SKILL.md

mkdir -p .agents/skills/my-team
cp codex/my-team/SKILL.md .agents/skills/my-team/SKILL.md
```

For another repository, run from its root and use the source path from your `sa3edi-skills` checkout. Ask before replacing an existing destination. The skill sets up persistent project instructions after approval; its rules live in `SKILL.md`.

## Repository structure

```text
sa3edi-skills/
├── README.md
├── .agents/
│   └── skills/my-team/SKILL.md
├── .claude/
│   └── skills/my-team/SKILL.md
├── .github/
│   └── copilot-instructions.md
├── AGENTS.md
├── CLAUDE.md
├── claude/
│   ├── el-kebeer/
│   │   ├── README.md
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   ├── laravel.md
│   │   │   ├── flutter.md
│   │   │   ├── devops.md
│   │   │   ├── seo.md
│   │   │   ├── tool-builder.md
│   │   │   └── session.md
│   │   └── scripts/
│   │       ├── kb-run.sh
│   │       ├── kb-usage.mjs
│   │       ├── mcp-template.mjs
│   │       └── guard-read.mjs
│   └── my-team/
│       ├── README.md
│       └── SKILL.md
├── codex/
│   ├── el-kebeer/
│   │   ├── README.md
│   │   ├── SKILL.md
│   │   ├── TOKEN-HABITS.md
│   │   ├── references/        (laravel, flutter, devops, seo, tool-builder)
│   │   ├── scripts/           (kb-run.sh, mcp-template.mjs)
│   │   └── config/
│   │       ├── config.toml
│   │       ├── cheap.config.toml
│   │       ├── daily.config.toml
│   │       ├── deep.config.toml
│   │       └── agents/
│   │           ├── scout.toml
│   │           ├── builder.toml
│   │           └── architect.toml
│   └── my-team/
│       ├── README.md
│       └── SKILL.md
└── tests/
    └── run.sh
```

## FAQ

### What is a skill?

A `SKILL.md` file contains a description and instructions for the tool to follow when it uses the skill. It is not a program that executes the steps or enforces routing by itself.

### Does it work with both Claude Code and Codex?

El Kebeer has a version for each tool. Use the matching version and check its guide for compatibility limits.

### Will it save tokens?

That is the goal, not a guarantee. The instructions reduce repeated reading, context, and long replies, but extra agents and retries can increase usage. The repository contains no published measurements establishing a saving rate.

### How do I give feedback?

Open an Issue in the repository or send a Pull Request. Include the tool, model, tool version, request you tried, expected result, and actual result.

## Contributing

Corrections, clearer instructions, and new skills are useful contributions. Keep each change focused, link each skill to its actual files, and keep the Arabic and English meanings aligned. If you tried the change, state the tool, its version, and what you checked.

</div>
