// Logic of the virtual Wasserpest experiment: how many bubbles rise in one minute at a given lamp distance. Pure and
// deterministic, so that a test can run it. The numbers are a model, not a real measurement: the nearer the lamp, the more bubbles, about 300 / distance.

/** The lamp distance in cm, or null when the lamp is off (darkness). */
export type Abstand = number | null;

/** One measurement: the distance (null = lamp off), the count and the number of the try. */
export interface Messung {
  abstand: Abstand;
  blasen: number;
  versuch: number;
}

/** The most rows the table keeps. */
export const MAX_ZEILEN = 8;

/**
 * The bubbles in one minute. In the dark none rise. Near the lamp 300 / distance bubbles rise, and every further
 * try of the same distance differs by at most one bubble (a real count is never exact).
 */
export function blasen(abstand: Abstand, versuch: number): number {
  if (abstand === null || abstand <= 0) return 0;
  const grund = Math.round(300 / abstand);
  const streuung = ((abstand + versuch) % 3) - 1;
  return Math.max(0, grund + streuung);
}

/** Adds a measurement and keeps the last MAX_ZEILEN rows. */
export function messen(zeilen: Messung[], abstand: Abstand): Messung[] {
  const versuch = zeilen.filter((z) => z.abstand === abstand).length;
  const neu: Messung = { abstand, blasen: blasen(abstand, versuch), versuch };
  return [...zeilen, neu].slice(-MAX_ZEILEN);
}

/** The text for readers without the figure: the table of the series with its numbers. */
export function beschreibung(abstaende: number[], kopf: [string, string], dunkel: string, einheit: string): string {
  const zeilen = abstaende.map((a) => `| ${a} ${einheit} | ${blasen(a, 0)} |`);
  zeilen.push(`| ${dunkel} | ${blasen(null, 0)} |`);
  return [`| ${kopf[0]} | ${kopf[1]} |`, "|---|---|", ...zeilen].join("\n");
}
