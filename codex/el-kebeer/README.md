### الكبير (El Kebeer)

سكيل للشغل اللي فيه خطوات كتير. بياخد الكلام زي ما هو (عربي، فويس، إنجليزي) ويحوله لمهام واضحة بالإنجليزي: الهدف، المدخلات، ويعتبر خلص لما. وبعدين يوزع الشغل: الموديلات الرخيصة تقرا وتلخص وتنفذ، والموديل الكبير يفكر ويقرر ويشيك في الآخر.

الفكرة إن النتيجة تبقى زي الموديل الكبير والتوكنز أقل بكتير. وفيه سلم تصعيد: لو موديل رخيص مظبطهاش، الشغل يطلع درجة واحدة ويجرب تاني، وبعد محاولتين الموديل الكبير بيعملها بنفسه.

## التركيب

كودكس:

```sh
mkdir -p ~/.agents/skills/el-kebeer
cp codex/el-kebeer/SKILL.md ~/.agents/skills/el-kebeer/SKILL.md
```

وحط الإعدادات في ~/.codex/config.toml والوكلاء في ~/.codex/agents/ زي ما مكتوب في codex/el-kebeer/config/. وبعد كده ناديه بـ $el-kebeer.

### El Kebeer

A skill for work with many steps. It takes a request as it comes (Egyptian Arabic, a voice-note transcript, or English) and turns it into clear English tasks: goal, inputs, done when. Then it routes the work: cheap models read, summarize and execute; the main model plans, decides and checks the result.

The goal is main-model quality at a fraction of the tokens. There is an escalation ladder: if a cheap model misses, the work moves up one level once, and after two tries the main model does it itself.

## Install

Codex:

```sh
mkdir -p ~/.agents/skills/el-kebeer
cp codex/el-kebeer/SKILL.md ~/.agents/skills/el-kebeer/SKILL.md
```

Put the config in ~/.codex/config.toml and the agents in ~/.codex/agents/, as written in codex/el-kebeer/config/. Then call it with $el-kebeer.
