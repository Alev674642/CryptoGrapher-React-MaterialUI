import { expect, test } from "vitest";
import { parseCoins, variations } from "./comparaison";

test("ids lus dans l'URL : blancs ignorés, 6 maximum", () => {
  expect(parseCoins(null)).toEqual(["bitcoin"]);
  expect(parseCoins(" , ")).toEqual(["bitcoin"]);
  expect(parseCoins("a,,b, a,c,d,e,f,g")).toEqual(["a", "b", "c", "d", "e", "f"]);
});

test("variation en % depuis le début, alignée dans le temps", () => {
  const { values } = variations([
    [[0, 100], [10, 110], [20, 50]],
    [[21, 4]], // cotation plus récente
  ]);
  expect(values[0].map((v) => Math.round(v!))).toEqual([0, 10, -50]);
  expect(values[1]).toEqual([null, null, 0]);
});
