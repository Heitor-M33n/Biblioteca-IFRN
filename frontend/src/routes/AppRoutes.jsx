
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Acervo from "../features/livros/pages/Acervo";
import DetalhesLivro from "../features/livros/pages/DetalhesLivro";
import Sobre from "../features/biblioteca/pages/Sobre";
import Login from "../features/auth/pages/Login";
import Cadastro from "../features/auth/pages/Cadastro";

function Home() {
  return <h1>SIABI — Biblioteca IFRN</h1>;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/acervo" element={<Acervo />} />

        <Route path="/login" element={<Login />} />

        <Route path="/cadastro" element={<Cadastro />} />

        <Route
          path="/livros/:id"
          element={<DetalhesLivro />}
        />

        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
