import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Slide,
} from "@mui/material";
import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { SingleCoin } from "../Config/ApiConfig";
import "../Styles/App.css";
import { DatasSingleCoin } from "../Types/SingleCoinTypes";
import { formatNumber } from "../Components/TableauDevises/TableauDevises";
import ChartCoin from "../Components/Chart/ChartCoin";
import ErrorAlert from "../Components/ErrorAlert";
import { appContext } from "../Utils/AppContext";
import { useFetch } from "../Utils/useFetch";
import { TransitionProps } from "@mui/material/transitions";

// texte seul : DOMParser n'exécute rien, et aucun lien "javascript:" n'est rendu
const toText = (html: string) =>
  new DOMParser().parseFromString(html, "text/html").body.textContent ?? "";

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction='up' ref={ref} {...props} />;
});

export default function CoinPage() {
  const { id = "" } = useParams();
  const [openDialog, setOpenDialog] = useState(false);
  const context = useContext(appContext);
  const { data, loading, error, retry } = useFetch<DatasSingleCoin>([
    SingleCoin(id),
  ]);
  const datas = data[0];

  if (loading) return <CircularProgress />;
  if (error || !datas) return <ErrorAlert onRetry={retry} />;

  const currency = context.currentCurrency.toLowerCase();
  const price = (values: Record<string, number | null>) =>
    `${formatNumber(values[currency])} ${context.symbol}`;
  const description = toText(datas.description.en);

  return (
    <div className='infoAndChart' style={{ padding: "1rem 0rem" }}>
      <div className='infoPart' style={{ padding: "1rem 1rem" }}>
        <img src={datas.image.large} alt={datas.name} height='100px' />
        <h1> {datas.name}</h1>
        <br />
        {description && (
          <button
            type='button'
            className='descriptionCoin'
            aria-haspopup='dialog'
            onClick={() => setOpenDialog(true)}>
            {description.split(". ")[0]}...
          </button>
        )}

        <br />
        <div
          style={{
            textAlign: "start",
            width: "100%",
          }}>
          <p>
            <strong>Prix actuel :</strong>{" "}
            {price(datas.market_data.current_price)}
          </p>
          <p>
            <strong>Market cap : </strong>
            {price(datas.market_data.market_cap)}
          </p>
          <p>
            <strong>Plus haut 24h : </strong>
            {price(datas.market_data.high_24h)}
          </p>
          <p>
            <strong>Plus bas 24h : </strong>
            {price(datas.market_data.low_24h)}
          </p>
        </div>
        <br />
        <div
          style={{
            textAlign: "start",
            width: "100%",
          }}>
          <p>
            <strong>Rang (market cap) : </strong>
            {datas.market_cap_rank ?? "–"}
          </p>
        </div>

        <br />
      </div>
      <div className='chartPart'>
        <ChartCoin datasCoin={datas}></ChartCoin>
      </div>
      <Dialog
        open={openDialog}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => {
          setOpenDialog(false);
        }}
        aria-describedby='alert-dialog-slide-description'>
        <DialogTitle>{datas.name}</DialogTitle>
        <DialogContent>
          <DialogContentText
            id='alert-dialog-slide-description'
            sx={{ whiteSpace: "pre-line" }}>
            {description}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpenDialog(false);
            }}>
            Ok
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
