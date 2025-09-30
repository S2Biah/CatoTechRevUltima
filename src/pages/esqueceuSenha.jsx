import {
  Paper,
  Typography,
  TextField,
  Button,
  Box
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import Link from "@mui/material/Link";
import './login.css';

export default function EsqueceuSenha() {
  return (
    <div className="login-container">
      <Paper className="login-paper" elevation={3}>
        <Typography variant="h4" className="login-title">
          Recuperar Senha
        </Typography>
        <Typography sx={{ mb: 2, textAlign: "center", color: "#555" }}>
          Informe seu e-mail para receber o link de recuperação.
        </Typography>
        <TextField label="E-mail" fullWidth margin="normal" />
        <Button variant="contained" fullWidth sx={{ mt: 2 }}>
          Enviar
        </Button>
        <Box sx={{ width: "100%", textAlign: "center", mt: 2 }}>
          <Link
            component={RouterLink}
            to="/login"
            underline="hover"
            sx={{ fontSize: "0.95rem" }}
          >
            Voltar para o login
          </Link>
        </Box>
        <div className="login-footer">
          PandaCode
        </div>
      </Paper>
    </div>
  );
}