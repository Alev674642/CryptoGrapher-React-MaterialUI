import { Point } from "../Types/SingleCoinTypes";

export const MAX_COINS = 6;

export function parseCoins(param: string | null): string[] {
  const ids = (param ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  const unique = [...new Set(ids)].slice(0, MAX_COINS);
  return unique.length ? unique : ["bitcoin"];
}

// Variation en % depuis le début de la période, alignée sur les dates de la série la plus longue
export function variations(series: Point[][]) {
  const longest = series.reduce((a, b) => (b.length > a.length ? b : a), []);
  const times = longest.map(([time]) => time);
  const step = times.length > 1 ? (times[times.length - 1] - times[0]) / (times.length - 1) : 0;

  const values = series.map((points) => {
    const base = points.find(([, price]) => price)?.[1];
    let i = 0;
    return times.map((time) => {
      while (
        i + 1 < points.length &&
        Math.abs(points[i + 1][0] - time) <= Math.abs(points[i][0] - time)
      )
        i++;
      if (!base || !points.length || Math.abs(points[i][0] - time) > step) return null;
      return (points[i][1] / base - 1) * 100;
    });
  });

  return { times, values };
}
