
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../features/home/pages/Home";
import Acervo from "../features/livros/pages/Acervo";
import DetalhesLivro from "../features/livros/pages/DetalhesLivro";
import Sobre from "../features/biblioteca/pages/Sobre";
import Header from "../components/layout/Header";
import Login from "../features/auth/pages/Login";
import Cadastro from "../features/auth/pages/Cadastro";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/sobre" element={<Sobre />} />

        {/* Rotas públicas temporariamente */}
        <Route path="/acervo" element={<Acervo />} />
        <Route path="/livros/:id" element={<DetalhesLivro />} />

        {/* 
          Futuramente, para proteger novamente:

          <Route element={<ProtectedRoute />}>
            <Route path="/acervo" element={<Acervo />} />
            <Route path="/livros/:id" element={<DetalhesLivro />} />
          </Route>
        */}
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
