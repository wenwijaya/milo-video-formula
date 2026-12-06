[![make.fun](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/c/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/wenwijaya/milo-video-formula/rank.svg)](https://make.fun/c/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/wenwijaya/milo-video-formula/reward.svg)](https://make.fun/c/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

# The Milo Formula — Best AI Video Formula for Animation

A compact, repeatable formula for AI animation video that locks one character, one sound and one look across every scene, applied scene by scene to the Milo story: Milo, a small orange tabby cat with big green eyes and a blue scarf, finds a glowing paper lantern in the rain.

## Entry

`main.ts` is a deterministic program (Node 22, no model calls, no network). Run it and it writes the formula as one text to `/output/entry.txt` (994 UTF-8 characters, inside the 1–1000 gate):

```sh
node main.ts
```

`MAKEFUN_OUTPUT_DIR`, when set, overrides the output directory; otherwise the text goes to `output/entry.txt`.

## The formula

- **Character lock:** a Milo character sheet (small orange tabby, big green eyes, blue scarf), fixed seed 42 and a Milo reference image carried into every scene prompt; any frame where the scarf or eyes change is rejected and regenerated.
- **Sound lock:** one voice for Milo (warm, soft, same voice ID), a soft rain loop, gentle piano in the same key and tempo, mixed at -14 LUFS.
- **Quality lock:** 9:16, 24fps, Pixar-style 3D, soft warm lighting, motion 0.4, no in-scene cuts.
- **Workflow:** lock sheet, seed, reference and voice once; fill the prompt template per scene; generate, check the locks, regenerate on drift; upscale, grade and mix.
- **Tools:** image generator (reference) → video generator (seed 42) → editor (cut + grade) → DAW (voice + SFX + music).
- **Scenes:** 1) Milo walks alone in the rain, lantern unlit. 2) The lantern lights warm gold and the rain turns to sparkles. 3) Milo shares the light with his friends under one big umbrella.

## Bounty

[Best AI Video Formula for Animation — Lock Character, Sound & Quality](https://make.fun/c/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804) on make.fun — program/v1, $2 prize pool, entry by @wenwwijaya.
