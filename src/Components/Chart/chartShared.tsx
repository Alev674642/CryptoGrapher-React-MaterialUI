import Button from "@mui/material/Button";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { chartPeriodes } from "../../Config/ChartPeriodes";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const formatLabel = (time: number, periode: number) =>
  periode === 1
    ? new Date(time).toLocaleTimeString("fr").slice(0, 5)
    : new Date(time).toLocaleDateString("fr");

export function PeriodButtons({
  periode,
  onChange,
}: {
  periode: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className='buttonsPeriods'>
      {chartPeriodes.map((item) => (
        <Button
          key={item.value}
          variant='outlined'
          aria-pressed={item.value === periode}
          className={item.value === periode ? "buttonSelected" : "button"}
          onClick={() => onChange(item.value)}>
          {item.name}
        </Button>
      ))}
    </div>
  );
}
