import { GUIDES_A } from "./guides-a.mjs";
import { GUIDES_B } from "./guides-b.mjs";
import { GUIDES_C } from "./guides-c.mjs";
import { GUIDES_D } from "./guides-d.mjs";
import { GUIDES_E } from "./guides-e.mjs";
import { EXTRA } from "./guide-extra.mjs";
import { EXTRA2 } from "./guide-extra-2.mjs";

export const GUIDES = [...GUIDES_A, ...GUIDES_B, ...GUIDES_C, ...GUIDES_D, ...GUIDES_E];

for (const guide of GUIDES) {
  const extra = EXTRA[guide.id];
  if (!extra) continue;
  if (extra.sv) guide.sv.blocks.push(...extra.sv);
  if (extra.en) guide.en.blocks.push(...extra.en);
  const more = EXTRA2[guide.id];
  if (!more) continue;
  if (more.sv) guide.sv.blocks.push(...more.sv);
  if (more.en) guide.en.blocks.push(...more.en);
}
