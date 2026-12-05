### الكبير (El Kebeer)

سكيل للشغل اللي فيه خطوات كتير. بياخد الكلام زي ما هو (عربي، فويس، إنجليزي) ويحوله لمهام واضحة بالإنجليزي: الهدف، المدخلات، ويعتبر خلص لما. وبعدين يوزع الشغل: الموديلات الرخيصة تقرا وتلخص وتنفذ، والموديل الكبير يفكر ويقرر ويشيك في الآخر.

الفكرة إن النتيجة تبقى زي الموديل الكبير والتوكنز أقل بكتير. وفيه سلم تصعيد: لو موديل رخيص مظبطهاش، الشغل يطلع درجة واحدة ويجرب تاني، وبعد محاولتين الموديل الكبير بيعملها بنفسه.

## التركيب

كلود كود:

```sh
mkdir -p ~/.claude/skills/el-kebeer
cp claude/el-kebeer/SKILL.md ~/.claude/skills/el-kebeer/SKILL.md
```

بعد كده ناديه بالاسم /el-kebeer، أو سيب الموديل يختاره لوحده لما الطلب يبقى فيه خطوات كتير.

### El Kebeer

A skill for work with many steps. It takes a request as it comes (Egyptian Arabic, a voice-note transcript, or English) and turns it into clear English tasks: goal, inputs, done when. Then it routes the work: cheap models read, summarize and execute; the main model plans, decides and checks the result.

The goal is main-model quality at a fraction of the tokens. There is an escalation ladder: if a cheap model misses, the work moves up one level once, and after two tries the main model does it itself.

## Install

Claude Code:

```sh
mkdir -p ~/.claude/skills/el-kebeer
cp claude/el-kebeer/SKILL.md ~/.claude/skills/el-kebeer/SKILL.md
```

Then call it by name (/el-kebeer), or let the model pick it up when a request has several steps.
