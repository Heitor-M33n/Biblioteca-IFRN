import { BrowserRouter, Routes, Route } from "react-router-dom";

import Acervo from "../features/livros/pages/Acervo";
import DetalhesLivro from "../features/livros/pages/DetalhesLivro";
import Sobre from "../features/biblioteca/pages/Sobre";
import Header from "../components/layout/Header";
import Login from "../features/auth/pages/Login";
import Cadastro from "../features/auth/pages/Cadastro";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

function Home() {
  return <h1>SIABI — Biblioteca IFRN</h1>;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        {/* Rotas públicas */}
        <Route path="/" element={<Home />} />

        <Route path="/acervo" element={<Acervo />} />

        <Route path="/livros/:id" element={<DetalhesLivro />} />

        <Route path="/sobre" element={<Sobre />} />

        <Route path="/login" element={<Login />} />

        <Route path="/cadastro" element={<Cadastro />} />

        {/* Rotas protegidas */}
        <Route element={<ProtectedRoute />}>
          {/* Adicione aqui as páginas que exigem login */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;