import { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Box
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import Link from "@mui/material/Link";
import './login.css';

export default function Cadastro() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="login-container">
      <Paper className="login-paper" elevation={3}>
        <Typography variant="h3" className="login-title">
          Cadastro
        </Typography>
        <TextField label="Nome" fullWidth margin="normal" />
        <TextField label="E-mail" fullWidth margin="normal" />
        <TextField
          label="Senha"
          type={showPassword ? "text" : "password"}
          fullWidth
          margin="normal"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword((show) => !show)}
                  edge="end"
                  size="large"
                >
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Confirmar Senha"
          type={showConfirm ? "text" : "password"}
          fullWidth
          margin="normal"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowConfirm((show) => !show)}
                  edge="end"
                  size="large"
                >
                  {showConfirm ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Button variant="contained" fullWidth sx={{ mt: 2 }}>
          Cadastrar
        </Button>
        <Box sx={{ width: "100%", textAlign: "center", mt: 2 }}>
          <Link
            component={RouterLink}
            to="/login"
            underline="hover"
            sx={{ fontSize: "0.95rem" }}
          >
            Já tem uma conta? Entrar
          </Link>
        </Box>
        <div className="login-footer">
          PandaCode
        </div>
      </Paper>
    </div>
  );
}