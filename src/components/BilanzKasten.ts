// Logic of the BilanzKasten: which of the two processes (Fotosynthese, Zellatmung) run in a plant cell with the light
// on or off, and which substances go in and out in the end. Pure, so that a test can run it.

export type Stoff = "licht" | "wasser" | "co2" | "zucker" | "o2" | "energie";
export type Richtung = "hinein" | "heraus";
export type Prozess = "fotosynthese" | "zellatmung";

export interface Zeile {
  stoff: Stoff;
  richtung: Richtung;
}

/** The arrows of the Fotosynthese box: light, water and carbon dioxide in, sugar and oxygen out. */
export const FOTOSYNTHESE: Zeile[] = [
  { stoff: "licht", richtung: "hinein" },
  { stoff: "wasser", richtung: "hinein" },
  { stoff: "co2", richtung: "hinein" },
  { stoff: "zucker", richtung: "heraus" },
  { stoff: "o2", richtung: "heraus" },
];

/** The arrows of the Zellatmung box: sugar and oxygen in, carbon dioxide, water and energy out. */
export const ZELLATMUNG: Zeile[] = [
  { stoff: "zucker", richtung: "hinein" },
  { stoff: "o2", richtung: "hinein" },
  { stoff: "co2", richtung: "heraus" },
  { stoff: "wasser", richtung: "heraus" },
  { stoff: "energie", richtung: "heraus" },
];

/** Zellatmung runs always, Fotosynthese only in the light. */
export function laeuft(prozess: Prozess, licht: boolean): boolean {
  return prozess === "zellatmung" || licht;
}

/**
 * What the plant cell exchanges with its surroundings as a whole. In the light the Fotosynthese is stronger than the
 * Zellatmung: oxygen goes out, carbon dioxide comes in. In the dark only the Zellatmung runs: oxygen comes in, carbon
 * dioxide goes out.
 */
export function gasaustausch(licht: boolean): { o2: Richtung; co2: Richtung } {
  return licht ? { o2: "heraus", co2: "hinein" } : { o2: "hinein", co2: "heraus" };
}

/** The text for readers without the figure: both boxes with their arrows. */
export function beschreibung(
  licht: boolean,
  namen: Record<Stoff, string>,
  prozesse: Record<Prozess, string>,
  texte: { hinein: string; heraus: string; laeuft: string; ruht: string },
): string {
  const zeilen = (liste: Zeile[]) => liste.map((z) => `${texte[z.richtung]}: ${namen[z.stoff]}`).join("; ");
  return (["fotosynthese", "zellatmung"] as Prozess[])
    .map(
      (p) =>
        `${prozesse[p]} (${laeuft(p, licht) ? texte.laeuft : texte.ruht}): ${zeilen(p === "fotosynthese" ? FOTOSYNTHESE : ZELLATMUNG)}`,
    )
    .join("\n");
}
