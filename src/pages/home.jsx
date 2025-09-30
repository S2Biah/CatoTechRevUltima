import { Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Typography variant="h3" gutterBottom>
        Bem-vindo à Home!
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Esta é a tela inicial do seu site feita com React + Material UI + Router DOM.
      </Typography>
      <Button variant="contained" color="primary" component={Link} to="/cadastro">
        Ir para Cadastro
      </Button>
    </>
  );
}
