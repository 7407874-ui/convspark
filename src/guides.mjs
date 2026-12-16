import { GUIDES_A } from "./guides-a.mjs";
import { GUIDES_B } from "./guides-b.mjs";
import { GUIDES_C } from "./guides-c.mjs";
import { GUIDES_D } from "./guides-d.mjs";
import { GUIDES_E } from "./guides-e.mjs";
import { GUIDES_F } from "./guides-f.mjs";
import { EXTRA } from "./guide-extra.mjs";
import { EXTRA2 } from "./guide-extra-2.mjs";
import { GUIDE_FAQ } from "./guide-faq.mjs";

export const GUIDES = [...GUIDES_A, ...GUIDES_B, ...GUIDES_C, ...GUIDES_D, ...GUIDES_E, ...GUIDES_F];

for (const guide of GUIDES) {
  const extra = EXTRA[guide.id];
  if (extra) {
    if (extra.sv) guide.sv.blocks.push(...extra.sv);
    if (extra.en) guide.en.blocks.push(...extra.en);
  }
  const more = EXTRA2[guide.id];
  if (more) {
    if (more.sv) guide.sv.blocks.push(...more.sv);
    if (more.en) guide.en.blocks.push(...more.en);
  }
  const faq = GUIDE_FAQ[guide.id];
  if (!faq?.sv || !faq?.en) throw new Error(`missing faq for ${guide.id}`);
  guide.sv.faqs = faq.sv;
  guide.en.faqs = faq.en;
}
