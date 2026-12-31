import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test } from "vitest";
import { appContext } from "../../Utils/AppContext";
import TableauDevises, { formatNumber } from "./TableauDevises";

const coin = (name: string, change: number | null) => ({
  id: name,
  name,
  symbol: name,
  image: "",
  current_price: 1,
  ath: 2,
  market_cap: 15000000000,
  market_cap_rank: 1,
  market_cap_change_percentage_24h: 0,
  price_change_percentage_24h: change,
});

test("formatNumber ne groupe pas les décimales et gère null", () => {
  expect(formatNumber(0.0465826)).toBe("0,0465826");
  expect(formatNumber(1234567.5)).toMatch(/^1\s234\s567,5$/);
  expect(formatNumber(null)).toBe("–");
});

test("affiche une variation 24h null et la trie en dernier", () => {
  render(
    <appContext.Provider
      value={{
        currentCurrency: "USD",
        symbol: "$",
        setCurrentCurrency: () => {},
        listCoins: [coin("vide", null), coin("bas", -1), coin("haut", 1)],
        isLoading: false,
        hasError: false,
        retry: () => {},
      }}>
      <MemoryRouter>
        <TableauDevises />
      </MemoryRouter>
    </appContext.Provider>
  );
  expect(screen.getByText("–")).toBeTruthy();
  const names = () =>
    screen.getAllByRole("link").map((link) => link.textContent?.split(/\s/)[0]);
  fireEvent.click(screen.getByText("Chgt 24H"));
  expect(names()).toEqual(["bas", "haut", "vide"]);
  fireEvent.click(screen.getByText("Chgt 24H"));
  expect(names()).toEqual(["haut", "bas", "vide"]);
});
