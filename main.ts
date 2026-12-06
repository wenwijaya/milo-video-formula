import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes the formula as one text to /output/entry.txt (1-1000 UTF-8 chars).
// Deterministic: no model calls, no network, no randomness.
const FORMULA = [
  "THE MILO FORMULA — one character, one sound, one look, every scene.",
  "",
  "CHARACTER LOCK: Milo sheet — small orange tabby, big green eyes, blue scarf. Fixed seed 42 + Milo reference image in every scene prompt; reject frames where scarf or eyes change.",
  "",
  "SOUND LOCK: one voice for Milo (warm, soft, same voice ID); soft rain loop; gentle piano, same key/tempo; mix at -14 LUFS.",
  "",
  "QUALITY LOCK: 9:16, 24fps, Pixar-style 3D, soft warm light, motion 0.4, no in-scene cuts.",
  "",
  "TEMPLATE: \"[Pixar 3D, 9:16, 24fps] [Milo sheet] [seed 42, ref image] [scene action] [warm light] [rain + piano]\".",
  "",
  "WORKFLOW: 1) lock sheet, seed, ref, voice once. 2) fill template per scene. 3) generate, check locks, regenerate on drift. 4) upscale, grade, mix.",
  "",
  "TOOLS: image gen (ref) -> video gen (seed 42) -> editor (cut + grade) -> DAW (voice + SFX + music).",
  "",
  "SCENES: 1) Milo walks alone in rain, lantern unlit. 2) Lantern lights warm gold, rain turns to sparkles. 3) Milo shares the light with friends under one big umbrella.",
].join("\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, FORMULA, "utf8");
  chmodSync(file, 0o644);
  const chars = [...FORMULA].length;
  console.log(`wrote ${file} (${chars} chars)`);
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry length ${chars} outside the 1-1000 gate`);
  }
}

main();
