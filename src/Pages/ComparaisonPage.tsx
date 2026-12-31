import {
  Accordion,
  AccordionSummary,
  Checkbox,
  FormControlLabel,
  FormGroup,
  CircularProgress,
  Dialog,
  Alert,
  AlertTitle,
} from "@mui/material";
import { useContext, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { appContext } from "../Utils/AppContext";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ComparaisonChartCoin from "../Components/Chart/ComparaisonChartCoin";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Container } from "@mui/system";
import ErrorAlert from "../Components/ErrorAlert";
import { MAX_COINS, parseCoins } from "../Utils/comparaison";

export default function ComparaisonPage() {
  const context = useContext(appContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const selected = parseCoins(searchParams.get("coins"));
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const [message, setMessage] = useState("");

  // les ids venus de l'URL hors du top 100 restent décochables
  const coins = [
    ...context.listCoins,
    ...selected
      .filter((id) => !context.listCoins.some((coin) => coin.id === id))
      .map((id) => ({ id, name: id })),
  ];

  const handleChange = (id: string) => {
    const next = selected.includes(id)
      ? selected.filter((other) => other !== id)
      : [...selected, id];
    if (!next.length) {
      setMessage("Au moins une devise doit rester sélectionnée.");
    } else if (next.length > MAX_COINS) {
      setMessage(
        "Vous ne pouvez pas comparer plus de 6 devises simultanément."
      );
    } else {
      // replace : Retour quitte la page au lieu de rejouer chaque case cochée
      navigate(
        { search: `?coins=${next.map(encodeURIComponent).join(",")}` },
        { replace: true }
      );
    }
  };

  return (
    <div className='comparaisonPage'>
      <div className='selectsDiv'>
        <Container>
          <Accordion
            onChange={(_, expanded) => {
              setIsAccordionOpen(expanded);
            }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls='panel1a-content'
              id='panel1a-header'>
              <Typography>Liste des devises</Typography>

              <KeyboardArrowDownIcon
                style={{
                  transform: isAccordionOpen ? "rotate(180deg)" : "",
                  transition: "all 0.3s",
                }}
              />
            </AccordionSummary>
            <AccordionDetails>
              {context.isLoading && <CircularProgress />}
              {context.hasError && <ErrorAlert onRetry={context.retry} />}
              <FormGroup row={true}>
                {coins.map((coin) => (
                  <FormControlLabel
                    key={coin.id}
                    control={
                      <Checkbox
                        checked={selected.includes(coin.id)}
                        onChange={() => handleChange(coin.id)}
                      />
                    }
                    label={coin.name}
                  />
                ))}
              </FormGroup>
            </AccordionDetails>
          </Accordion>
        </Container>
        <Dialog open={message !== ""} onClose={() => setMessage("")}>
          <Alert>
            <AlertTitle>Information</AlertTitle>
            {message}
          </Alert>
        </Dialog>
      </div>
      <div className='chartDiv'>
        <ComparaisonChartCoin coinIds={selected} />
      </div>
    </div>
  );
}
