<div dir="rtl" lang="ar">

# My Team — Claude Code

سكيل لتنظيم شغل الفريق داخل الريبو: كل محادثة تبدأ باختيار عضو من القائمة، وبعدها يلتزم الموديل بدوره ومهامه وحدوده. قواعد الفريق الدائمة موجودة في `SKILL.md` نفسه، مش في ملف مؤقت.

## التثبيت داخل المشروع

انسخ `SKILL.md` إلى مجلد السكيلز الخاص بالمشروع، وليس مجلد المستخدم. شغّل الأوامر من جذر الريبو المستهدف، واستبدل مسار المصدر بمسار نسخة `sa3edi-skills` عندك. نفّذ أمر النسخ فقط لو الملف الهدف مش موجود؛ لو موجود، راجعه واسأل قبل استبداله.

```sh
mkdir -p .claude/skills/my-team
cp /path/to/sa3edi-skills/claude/my-team/SKILL.md .claude/skills/my-team/SKILL.md
```

بعد التثبيت، لازم يكون `AGENTS.md` في الريبو موصلًا للسكيل عشان قواعد اختيار العضو تتطبق في كل محادثة جديدة. عند عدم وجود فريق، السكيل يعرض إعداد الفريق الأول؛ لا يبدأ أي شغل قبل اختيار العضو وقراءة ملفه.

## الملفات اللي يديرها الإعداد الأول

- `.agent/team/README.md`: جدول الأعضاء والأدوار والمهام المختارة.
- `.agent/team/<member-id>.md`: ملف لكل عضو، مبني من القوائم الثابتة.
- `.agent/me`: معرّف محلي للعضو الحالي؛ لا يُرفع إلى Git.
- `AGENTS.md` و`CLAUDE.md` و`.github/copilot-instructions.md`: تعليمات توصل لوثائق الفريق والسكيل.

يظل `.agent/team/` متعقبًا في Git؛ تجاهل `.agent/me` فقط. لو أي ملف مستهدف موجود، السكيل يسأل قبل تعديله. ما تكتبش أسرار في ملف الفريق أو إعداداته.

## الأدوار

مدير المشروع، باك اند، فرونت اند، موبايل، ديزاين، QA، وDevOps. لكل دور خمس مهام جاهزة؛ إضافة عضو واختيار مهامه يتمان بالأرقام فقط. راجع [SKILL.md](SKILL.md) للقوائم وسير التشغيل الكامل.

</div>

<div dir="ltr" lang="en">

# My Team — Claude Code

A project-local team workflow. Each conversation starts by selecting a roster member, then follows that member's role, selected duties, and boundaries. The persistent team rules live in `SKILL.md`, not in a temporary file.

## Install in the project

Copy `SKILL.md` into the target project's skill directory, not the user's home directory. Run these commands from the target repository root and replace the source path with your local `sa3edi-skills` checkout. Run the copy command only if the destination does not exist; if it does, inspect it and ask before replacing it.

```sh
mkdir -p .claude/skills/my-team
cp /path/to/sa3edi-skills/claude/my-team/SKILL.md .claude/skills/my-team/SKILL.md
```

After installation, the repository's `AGENTS.md` must load this skill's startup policy for every new conversation. If no team exists, the skill offers to set it up and does no work until a member is selected and their profile is read.

## Files created by team setup

- `.agent/team/README.md`: roster of members, roles, and selected duties.
- `.agent/team/<member-id>.md`: one profile per member, generated from fixed menus.
- `.agent/me`: local active-member ID; never commit it.
- `AGENTS.md`, `CLAUDE.md`, and `.github/copilot-instructions.md`: entry points to the team instructions and skill.

Track `.agent/team/` in Git and ignore only `.agent/me`. The skill asks before changing any existing target file. Never put secrets in team files or settings.

## Roles

Project manager, backend, frontend, mobile, design, QA, and DevOps. Each role has five ready-made duties, selected by number only. See [SKILL.md](SKILL.md) for the complete menus and workflow.

</div>
