import { useContext } from "react";
import AliceCarousel from "react-alice-carousel";
import { Link } from "react-router-dom";
import { TrendingCoins } from "../../Config/ApiConfig";
import { appContext } from "../../Utils/AppContext";
import { useFetch } from "../../Utils/useFetch";
import { MarketCoin } from "../../Types/SingleCoinTypes";
import { formatNumber } from "../TableauDevises/TableauDevises";
import "../../Styles/App.css";

const percent = (value: number | null) =>
  value === null ? "–" : `${Math.floor(value * 100) / 100}%`;

export default function CarrouselBanniere() {
  const context = useContext(appContext);
  // en cas d'échec le carrousel reste vide, sans message
  const { data } = useFetch<MarketCoin[]>([
    TrendingCoins(context.currentCurrency),
  ]);
  const trendingCoins = data[0] ?? [];

  const itemsCarousel = trendingCoins.map((coin, key) => {
    const pourcentageIndication =
      (coin.price_change_percentage_24h ?? 0) > 0 ? "+" : "";
    const change = coin.price_change_percentage_24h;
    const stylePourcentage = {
      fontWeight: "bold",
      color: change === null ? undefined : change > 0 ? "green" : "red",
    };

    return (
      <Link key={key} to={`/coin/${coin.id}`}>
        <div
          className='itemCarousel'
        >
          <p className='coinName-itemCarousel'>{coin.name}</p>
          <p style={{ fontSize: 18 }}>
            {formatNumber(coin.current_price)} {context.symbol}
          </p>
          <p style={stylePourcentage}>
            {pourcentageIndication}
            {percent(coin.price_change_percentage_24h)} (
            {percent(coin.market_cap_change_percentage_24h)})
          </p>
          <img
            src={coin.image}
            alt={coin.id}
            style={{ height: 80, margin: "0.5rem 0.5rem" }}
          />
        </div>
      </Link>
    );
  });

  const responsive = {
    0: { items: 2 },
    568: { items: 3 },
    1024: { items: 4 },
  };

  return (
    <div className='CarrouselBanniere'>
      <AliceCarousel
        mouseTracking
        infinite
        autoPlayInterval={1000}
        animationDuration={1500}
        disableDotsControls
        disableButtonsControls
        responsive={responsive}
        autoPlay
        items={itemsCarousel}
      />
    </div>
  );
}
