import { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  FormControlLabel,
  Checkbox,
  Box
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import Link from "@mui/material/Link";
import './login.css';  

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <div className="login-container">
      <Paper className="login-paper" elevation={3}>
        <Typography variant="h3" className="login-title">
          CatoTech
        </Typography>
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
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            mt: 1,
            mb: 1,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                color="primary"
                size="small"
              />
            }
            label="Lembrar-me"
          />
          <Link
            component={RouterLink}
            to="/esqueceuSenha"
            underline="hover"
            sx={{ fontSize: "0.95rem" }}
          >
            Esqueceu sua senha?
          </Link>
        </Box>
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          component={RouterLink}
          to="/home"
        >
          Entrar
        </Button>
        <Box sx={{ width: "100%", textAlign: "center", mt: 2 }}>
          <Link
            component={RouterLink}
            to="/cadastro"
            underline="hover"
            sx={{ fontSize: "0.95rem" }}
          >
            Cadastrar nova conta
          </Link>
        </Box>
        <div className="login-footer">
          PandaCode
        </div>
      </Paper>
    </div>
  );
}