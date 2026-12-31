import { CircularProgress } from "@mui/material";
import { ChartOptions } from "chart.js";
import { useContext, useState } from "react";
import { Line } from "react-chartjs-2";
import { HistoricalChart } from "../../Config/ApiConfig";
import { appContext } from "../../Utils/AppContext";
import { useFetch } from "../../Utils/useFetch";
import { variations } from "../../Utils/comparaison";
import { MarketChart } from "../../Types/SingleCoinTypes";
import "../../Styles/App.css";
import ErrorAlert from "../ErrorAlert";
import { formatLabel, PeriodButtons } from "./chartShared";

const options: ChartOptions<"line"> = {
  responsive: true,
  interaction: {
    mode: "index",
    intersect: false,
  },
  elements: { point: { radius: 1 } },
  plugins: {
    tooltip: {
      callbacks: {
        label: (item) => `${item.dataset.label} : ${item.parsed.y.toFixed(2)} %`,
      },
    },
  },
  scales: {
    y: {
      ticks: { callback: (value) => `${value} %` },
    },
  },
};

const colorsLine = ["#00bbf9", "red", "orange", "white", "lightgrey", "pink"];

export default function ComparaisonChartCoin({
  coinIds,
}: {
  coinIds: string[];
}) {
  const [periode, setPeriode] = useState(1);
  const context = useContext(appContext);
  const { data, loading, error, retry } = useFetch<MarketChart>(
    coinIds.map((id) => HistoricalChart(id, periode, context.currentCurrency))
  );
  const { times, values } = variations(data.map((chart) => chart?.prices ?? []));

  const datasets = coinIds.map((id, index) => ({
    label: context.listCoins.find((coin) => coin.id === id)?.name ?? id,
    data: values[index],
    borderColor: colorsLine[index],
    backgroundColor: colorsLine[index],
    spanGaps: true,
  }));

  return (
    <div>
      {error && <ErrorAlert onRetry={retry} />}
      <div className='chartDiv'>
        {loading ? (
          <CircularProgress />
        ) : (
          <Line
            options={options}
            data={{
              labels: times.map((time) => formatLabel(time, periode)),
              datasets: datasets.filter((_, index) => data[index]),
            }}
          />
        )}
      </div>
      <div className='chartButtonDiv'>
        <PeriodButtons periode={periode} onChange={setPeriode} />
      </div>
    </div>
  );
}
