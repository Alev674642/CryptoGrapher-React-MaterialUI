import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { appContext } from "../../Utils/AppContext";
import TableauDevises from "./TableauDevises";

jest.mock("axios", () => ({ get: jest.fn() }));

test("affiche une devise dont la variation 24h est null", () => {
  const coin = {
    id: "figure-heloc",
    name: "Figure Heloc",
    symbol: "figr_heloc",
    current_price: 1,
    ath: 2,
    market_cap: 15000000000,
    price_change_percentage_24h: null,
  };
  render(
    <appContext.Provider
      value={{
        currentCurrency: "USD",
        symbol: "$",
        setCurrentCurrency: () => {},
        listCoins: [coin],
        setCoinSelected: () => {},
        coinSelected: "",
        isLoading: false,
      }}>
      <MemoryRouter>
        <TableauDevises />
      </MemoryRouter>
    </appContext.Provider>
  );
  expect(screen.getByText(/Figure Heloc/)).toBeTruthy();
  expect(screen.getByText(/^–\s%$/)).toBeTruthy();
});
