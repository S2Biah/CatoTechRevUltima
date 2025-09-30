import { AppBar, Toolbar, Typography, Button, Box, Container } from "@mui/material";
import { Outlet, Link } from "react-router-dom";

export default function MainLayout() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Header */}
      <AppBar position="static" sx={{ background: "#0a1a2f" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Minha Aplicação
          </Typography>
          <Button color="inherit" component={Link} to="/login">
            Login
          </Button>
        </Toolbar>
      </AppBar>

      {/* Conteúdo dinâmico (Home, etc.) */}
      <Container sx={{ flex: 1, mt: 4 }}>
        <Outlet /> {/* 👈 Aqui entram as páginas que usam esse layout */}
      </Container>

      {/* Footer */}
      <Box sx={{ py: 2, textAlign: "center", background: "#f5f5f5", mt: "auto" }}>
        <Typography variant="body2">© 2025 - Minha Aplicação</Typography>
      </Box>
    </Box>
  );
}
