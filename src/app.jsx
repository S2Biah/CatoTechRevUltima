import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/mainLayout";
import Home from "./pages/home";
import Login from "./pages/login";
import Cadastro from "./pages/cadastro";
import EsqueceuSenha from "./pages/esqueceuSenha";

function App() {
  return (
    <Routes>
      {/* Rotas com layout */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} /> {/* 👈 carrega Home na / */}
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/esqueceuSenha" element={<EsqueceuSenha />} />
    </Routes>
  );
}

export default App;
