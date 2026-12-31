import { CircularProgress, FormControlLabel, FormGroup } from "@mui/material";
import { useContext, useState } from "react";
import { Line } from "react-chartjs-2";
import { HistoricalChart } from "../../Config/ApiConfig";
import { appContext } from "../../Utils/AppContext";
import { useFetch } from "../../Utils/useFetch";
import { DatasSingleCoin, MarketChart } from "../../Types/SingleCoinTypes";
import "../../Styles/App.css";
import Checkbox from "@mui/material/Checkbox";
import ErrorAlert from "../ErrorAlert";
import { formatLabel, PeriodButtons } from "./chartShared";

interface IShowGraph {
  price: boolean;
  marketcap: boolean;
  volume: boolean;
}

export default function ChartCoin({
  datasCoin,
}: {
  datasCoin: DatasSingleCoin;
}) {
  const [periode, setPeriode] = useState(1);
  const [showGraph, setShowGrap] = useState<IShowGraph>({
    price: true,
    marketcap: false,
    volume: false,
  });

  const context = useContext(appContext);
  const { data: responses, loading, error, retry } = useFetch<MarketChart>([
    HistoricalChart(datasCoin.id, periode, context.currentCurrency),
  ]);
  const chart = responses[0];

  const handleChangeCheckBox = (arg: IShowGraph) => {
    setShowGrap(arg);
  };

  const options = {
    responsive: true,
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    elements: { point: { radius: 1 } },
    plugins: {
      legend: {
        display: false,
      },
    },
    stacked: false,
    scales: {
      y: {
        type: "linear" as const,
        display: true,
        position: "left" as const,
      },
      y1: {
        type: "linear" as const,
        display: showGraph.marketcap,
        position: "right" as const,
        grid: {
          drawOnChartArea: false,
        },
      },
      y2: {
        type: "linear" as const,
        display: showGraph.volume,
        position: "right" as const,
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  const labels = chart?.prices.map(([time]) => formatLabel(time, periode)) ?? [];
  const datas = chart?.prices.map(([, value]) => value) ?? [];
  const datasMarketCap = chart?.market_caps.map(([, value]) => value) ?? [];
  const datasTotalVolume = chart?.total_volumes.map(([, value]) => value) ?? [];

  const myDataSets = [];
  if (showGraph.price) {
    myDataSets.push({
      label: datasCoin.name,
      data: datas,
      borderColor: "#00bbf9",
      backgroundColor: "#00bbf9",
      yAxisID: "y",
    });
  }
  if (showGraph.marketcap) {
    myDataSets.push({
      label: "Market cap",
      data: datasMarketCap,
      borderColor: "#7cddf5",
      backgroundColor: "#7cddf5",
      yAxisID: "y1",
    });
  }
  if (showGraph.volume) {
    myDataSets.push({
      label: "Total volume",
      data: datasTotalVolume,
      borderColor: "#e71c1c",
      backgroundColor: "#e71c1c",
      yAxisID: "y2",
    });
  }

  const data = {
    labels,
    datasets: myDataSets,
  };

  return (
    <div>
      <div className='chartDiv'>
        {loading ? (
          <CircularProgress />
        ) : error ? (
          <ErrorAlert onRetry={retry} />
        ) : (
          <Line options={options} data={data} />
        )}
      </div>
      <div className='chartButtonDiv'>
        <div className='checkBoxes'>
          <FormGroup row={true}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={showGraph.price}
                  onChange={() =>
                    handleChangeCheckBox({
                      ...showGraph,
                      price: !showGraph.price,
                    })
                  }
                />
              }
              label='Prix'
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={showGraph.marketcap}
                  onChange={() =>
                    handleChangeCheckBox({
                      ...showGraph,
                      marketcap: !showGraph.marketcap,
                    })
                  }
                />
              }
              label='Market cap'
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={showGraph.volume}
                  onChange={() =>
                    handleChangeCheckBox({
                      ...showGraph,
                      volume: !showGraph.volume,
                    })
                  }
                />
              }
              label='Volume'
            />
          </FormGroup>
        </div>
        <PeriodButtons periode={periode} onChange={setPeriode} />
      </div>
    </div>
  );
}
