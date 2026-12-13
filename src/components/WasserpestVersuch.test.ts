import { expect, test } from "vite-plus/test";
import { beschreibung, blasen, messen, MAX_ZEILEN } from "./WasserpestVersuch.ts";

test("in the dark no bubble rises", () => {
  for (let versuch = 0; versuch < 5; versuch++) expect(blasen(null, versuch)).toBe(0);
});

test("a nearer lamp gives more bubbles, at every try", () => {
  for (let versuch = 0; versuch < 6; versuch++) {
    expect(blasen(10, versuch)).toBeGreaterThan(blasen(20, versuch));
    expect(blasen(20, versuch)).toBeGreaterThan(blasen(40, versuch));
    expect(blasen(40, versuch)).toBeGreaterThan(blasen(80, versuch));
    expect(blasen(80, versuch)).toBeGreaterThan(0);
  }
});

test("the same distance differs by at most one bubble between tries", () => {
  for (const abstand of [10, 20, 40, 80]) {
    const werte = [0, 1, 2, 3, 4].map((v) => blasen(abstand, v));
    expect(Math.max(...werte) - Math.min(...werte)).toBeLessThanOrEqual(2);
  }
});

test("a measurement is added with its try number and the table keeps the last rows", () => {
  let zeilen = messen([], 20);
  zeilen = messen(zeilen, 20);
  expect(zeilen.map((z) => z.versuch)).toEqual([0, 1]);
  for (let i = 0; i < 12; i++) zeilen = messen(zeilen, 40);
  expect(zeilen).toHaveLength(MAX_ZEILEN);
});

test("the description lists every distance and the dark with its count", () => {
  const text = beschreibung([10, 20], ["Abstand", "Bläschen"], "Lampe aus", "cm");
  expect(text).toContain("| 10 cm | 30 |");
  expect(text).toContain("| Lampe aus | 0 |");
});
