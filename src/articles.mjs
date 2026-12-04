import { LENGTH } from "./articles-length.mjs";
import { MASS } from "./articles-mass.mjs";
import { TEMPERATURE } from "./articles-temperature.mjs";
import { VOLUME } from "./articles-volume.mjs";
import { AREA } from "./articles-area.mjs";
import { SPEED } from "./articles-speed.mjs";
import { TIME } from "./articles-time.mjs";
import { DATA } from "./articles-data.mjs";
import { ENERGY } from "./articles-energy.mjs";
import { PRESSURE } from "./articles-pressure.mjs";
import { POWER } from "./articles-power.mjs";
import { ANGLE } from "./articles-angle.mjs";
import { FREQUENCY } from "./articles-frequency.mjs";
import { FUEL } from "./articles-fuel.mjs";
import { FORCE } from "./articles-force.mjs";
import { COOKING } from "./articles-cooking.mjs";
import { ES_1 } from "./articles-es-1.mjs";
import { ES_2 } from "./articles-es-2.mjs";
import { ES_3 } from "./articles-es-3.mjs";
import { ES_4 } from "./articles-es-4.mjs";
import { ZH_1 } from "./articles-zh-1.mjs";
import { ZH_2 } from "./articles-zh-2.mjs";
import { ZH_3 } from "./articles-zh-3.mjs";
import { ZH_4 } from "./articles-zh-4.mjs";
import { HI_1 } from "./articles-hi-1.mjs";
import { HI_2 } from "./articles-hi-2.mjs";
import { HI_3 } from "./articles-hi-3.mjs";
import { HI_4 } from "./articles-hi-4.mjs";
import { NO_1 } from "./articles-no-1.mjs";
import { NO_2 } from "./articles-no-2.mjs";
import { NO_3 } from "./articles-no-3.mjs";
import { NO_4 } from "./articles-no-4.mjs";

/** Keyed by lang:from:to. Missing keys keep the short template. */
export const ARTICLES = {
  ...LENGTH, ...MASS, ...TEMPERATURE, ...VOLUME, ...AREA, ...SPEED, ...TIME,
  ...DATA, ...ENERGY, ...PRESSURE, ...POWER, ...ANGLE, ...FREQUENCY, ...FUEL, ...FORCE, ...COOKING,
  ...ES_1, ...ES_2, ...ES_3, ...ES_4,
  ...ZH_1, ...ZH_2, ...ZH_3, ...ZH_4,
  ...HI_1, ...HI_2, ...HI_3, ...HI_4,
  ...NO_1, ...NO_2, ...NO_3, ...NO_4
};
