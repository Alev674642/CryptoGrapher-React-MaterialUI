import {
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  TableBody,
  CircularProgress,
  Pagination,
  IconButton,
  FormControlLabel,
  Switch,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import Paper from "@mui/material/Paper";
import { Container } from "@mui/system";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { appContext } from "../../Utils/AppContext";
import { MarketCoin } from "../../Types/SingleCoinTypes";
import ErrorAlert from "../ErrorAlert";

const numberFormat = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 8,
});

export const formatNumber = function (num?: number | null) {
  // CoinGecko renvoie null pour les données manquantes
  return num == null ? "–" : numberFormat.format(num);
};

const athChange = (coin: MarketCoin) =>
  coin.current_price == null || !coin.ath
    ? null
    : ((coin.current_price - coin.ath) * 100) / coin.ath;

const columns = [
  { label: "#", value: (c: MarketCoin) => c.market_cap_rank },
  { label: "Devise", value: (c: MarketCoin) => c.name },
  { label: "Valeur", value: (c: MarketCoin) => c.current_price },
  { label: "Chgt 24H", value: (c: MarketCoin) => c.price_change_percentage_24h },
  { label: "ATH", value: (c: MarketCoin) => c.ath },
  { label: "Chgt ATH", value: athChange },
  { label: "Market Cap", value: (c: MarketCoin) => c.market_cap },
];

type Sort = { column: number; direction: "asc" | "desc" };

// les valeurs manquantes restent en bas quel que soit le sens
function sortCoins(coins: MarketCoin[], { column, direction }: Sort) {
  const { value } = columns[column];
  return [...coins].sort((a, b) => {
    const x = value(a);
    const y = value(b);
    if (x == null || y == null) return Number(x == null) - Number(y == null);
    const order =
      typeof x === "string" ? x.localeCompare(String(y)) : x - Number(y);
    return direction === "asc" ? order : -order;
  });
}

const FAVORIS = "favoris";

function readFavoris(): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(FAVORIS) ?? "[]");
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

const longueurTableau = 15;

export default function TableauDevises() {
  const [recherche, setRecherche] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<Sort | null>(null);
  const [favoris, setFavoris] = useState(readFavoris);
  const [favorisSeuls, setFavorisSeuls] = useState(false);

  const context = useContext(appContext);
  const navigate = useNavigate();

  const search = recherche.toLowerCase();
  const filtered = context.listCoins.filter(
    (coin) =>
      (!favorisSeuls || favoris.includes(coin.id)) &&
      (coin.name.toLowerCase().includes(search) ||
        coin.symbol.toLowerCase().includes(search))
  );
  const sorted = sort ? sortCoins(filtered, sort) : filtered;
  const pageCount = Math.ceil(sorted.length / longueurTableau);
  const currentPage = Math.max(1, Math.min(page, pageCount));
  // une recherche affiche tous les résultats, sans pagination
  const rows = search
    ? sorted
    : sorted.slice(
        (currentPage - 1) * longueurTableau,
        currentPage * longueurTableau
      );

  const handleSort = (column: number) => {
    setSort({
      column,
      direction:
        sort?.column === column && sort.direction === "asc" ? "desc" : "asc",
    });
    setPage(1);
  };

  const toggleFavori = (id: string) => {
    const next = favoris.includes(id)
      ? favoris.filter((favori) => favori !== id)
      : [...favoris, id];
    setFavoris(next);
    try {
      localStorage.setItem(FAVORIS, JSON.stringify(next));
    } catch {
      // stockage refusé : les favoris ne durent que le temps de la visite
    }
  };

  return (
    <Container style={{ textAlign: "center", marginBottom: "2rem" }}>
      <h3
        style={{
          letterSpacing: "0.5rem",
          fontFamily: "Roboto",
          margin: "2rem 0",
          fontSize: "25px",
          fontWeight: "700",
        }}>
        Tableau des devises
      </h3>
      <TextField
        id='outlined-basic'
        label='🔎 Rechercher une devise '
        variant='outlined'
        style={{ width: "100%", margin: "0 0 1rem 0" }}
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />
      <FormControlLabel
        control={
          <Switch
            checked={favorisSeuls}
            onChange={(e) => setFavorisSeuls(e.target.checked)}
          />
        }
        label='Favoris uniquement'
      />
      {context.isLoading ? (
        <CircularProgress />
      ) : context.hasError ? (
        <ErrorAlert onRetry={context.retry} />
      ) : (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} size='small' aria-label='Tableau des devises'>
            <TableHead style={{ backgroundColor: "#38a3a5" }}>
              <TableRow>
                {columns.map((column, index) => (
                  <TableCell
                    key={column.label}
                    align={index < 2 ? "left" : "right"}
                    sortDirection={
                      sort?.column === index ? sort.direction : false
                    }>
                    <TableSortLabel
                      active={sort?.column === index}
                      direction={
                        sort?.column === index ? sort.direction : "asc"
                      }
                      onClick={() => handleSort(index)}>
                      {column.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {!rows.length && (
                <TableRow>
                  <TableCell colSpan={columns.length} align='center'>
                    Aucune devise à afficher.
                  </TableCell>
                </TableRow>
              )}
              {rows.map((row) => {
                const change = row.price_change_percentage_24h;
                const fromAth = athChange(row);
                const favori = favoris.includes(row.id);
                return (
                <TableRow
                  hover
                  key={row.id}
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                    "&:nth-of-type(odd)": {
                      backgroundColor: "#49556b",
                    },
                  }}
                  onClick={() => navigate(`/coin/${row.id}`)}>
                  <TableCell align='left' sx={{ whiteSpace: "nowrap" }}>
                    <IconButton
                      size='small'
                      aria-label={`Favori : ${row.name}`}
                      aria-pressed={favori}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavori(row.id);
                      }}>
                      {favori ? (
                        <StarIcon fontSize='small' />
                      ) : (
                        <StarBorderIcon fontSize='small' />
                      )}
                    </IconButton>
                    {row.market_cap_rank}
                  </TableCell>
                  <TableCell component='th' scope='row'>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <img
                        src={row.image}
                        alt={row.name}
                        style={{ height: "30px", margin: "0 1rem 0 0" }}
                      />
                      <Link
                        to={`/coin/${row.id}`}
                        onClick={(e) => e.stopPropagation()}>
                        {row.name}&nbsp;({row.symbol.toUpperCase()})
                      </Link>
                    </div>
                  </TableCell>
                  <TableCell align='right'>
                    {formatNumber(row.current_price)}&nbsp;
                    {context.symbol}
                  </TableCell>
                  <TableCell
                    align='right'
                    style={
                      change == null
                        ? undefined
                        : {
                            color: change > 0 ? "#38a3a5" : "red",
                            fontWeight: "bold",
                          }
                    }>
                    {change == null
                      ? "–"
                      : `${change > 0 ? "+" : ""}${change.toFixed(2)}\u00a0%`}
                  </TableCell>
                  <TableCell align='right'>
                    {formatNumber(row.ath)}&nbsp;
                    {context.symbol}
                  </TableCell>
                  <TableCell align='right'>
                    {fromAth?.toFixed(2) ?? "–"}
                  </TableCell>
                  <TableCell align='right'>
                    {row.market_cap == null
                      ? "–"
                      : `${formatNumber(Math.round(row.market_cap / 1e6))}M`}
                  </TableCell>
                </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "1rem",
        }}>
        {!search && (
          <Pagination
            count={pageCount}
            page={currentPage}
            onChange={(_, _page) => {
              setPage(_page);
              window.scroll(0, 450);
            }}
          />
        )}
      </div>
    </Container>
  );
}
