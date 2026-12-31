import { Alert, Button } from "@mui/material";

export default function ErrorAlert({ onRetry }: { onRetry: () => void }) {
  return (
    <Alert
      severity='error'
      sx={{ margin: "1rem" }}
      action={
        <Button color='inherit' size='small' onClick={onRetry}>
          Réessayer
        </Button>
      }>
      Impossible de récupérer les données de CoinGecko (limite de requêtes
      possible). Patientez un instant puis réessayez.
    </Alert>
  );
}
