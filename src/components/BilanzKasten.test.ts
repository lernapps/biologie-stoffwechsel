import { expect, test } from "vite-plus/test";
import { beschreibung, FOTOSYNTHESE, gasaustausch, laeuft, ZELLATMUNG } from "./BilanzKasten.ts";

const namen = {
  licht: "Licht",
  wasser: "Wasser",
  co2: "Kohlenstoffdioxid",
  zucker: "Traubenzucker",
  o2: "Sauerstoff",
  energie: "Energie",
};
const prozesse = { fotosynthese: "Fotosynthese", zellatmung: "Zellatmung" };
const texte = { hinein: "hinein", heraus: "heraus", laeuft: "läuft", ruht: "ruht" };

test("the Zellatmung runs in the light and in the dark, the Fotosynthese only in the light", () => {
  expect(laeuft("zellatmung", true)).toBe(true);
  expect(laeuft("zellatmung", false)).toBe(true);
  expect(laeuft("fotosynthese", true)).toBe(true);
  expect(laeuft("fotosynthese", false)).toBe(false);
});

test("the arrows of the two boxes are turned round: what goes in at one comes out at the other", () => {
  const rein = (l: typeof FOTOSYNTHESE) => l.filter((z) => z.richtung === "hinein").map((z) => z.stoff);
  const raus = (l: typeof FOTOSYNTHESE) => l.filter((z) => z.richtung === "heraus").map((z) => z.stoff);
  expect(raus(FOTOSYNTHESE)).toContain("zucker");
  expect(rein(ZELLATMUNG)).toContain("zucker");
  expect(raus(FOTOSYNTHESE)).toContain("o2");
  expect(rein(ZELLATMUNG)).toContain("o2");
  expect(rein(FOTOSYNTHESE)).toContain("co2");
  expect(raus(ZELLATMUNG)).toContain("co2");
  expect(raus(ZELLATMUNG)).toContain("energie");
  expect(rein(FOTOSYNTHESE)).toContain("licht");
});

test("in the light oxygen goes out, in the dark it comes in", () => {
  expect(gasaustausch(true)).toEqual({ o2: "heraus", co2: "hinein" });
  expect(gasaustausch(false)).toEqual({ o2: "hinein", co2: "heraus" });
});

test("the description names both processes with their state and every arrow", () => {
  const dunkel = beschreibung(false, namen, prozesse, texte);
  expect(dunkel).toContain("Fotosynthese (ruht)");
  expect(dunkel).toContain("Zellatmung (läuft)");
  expect(dunkel).toContain("hinein: Sauerstoff");
  const hell = beschreibung(true, namen, prozesse, texte);
  expect(hell).toContain("Fotosynthese (läuft)");
  expect(hell).toContain("heraus: Energie");
});
