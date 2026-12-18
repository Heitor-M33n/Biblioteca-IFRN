import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../features/home/pages/Home";
import Acervo from "../features/livros/pages/Acervo";
import DetalhesLivro from "../features/livros/pages/DetalhesLivro";
import CadastroLivro from "../features/livros/pages/CadastroLivro";
import CadastroExemplar from "../features/livros/pages/CadastroExemplar";
import Sobre from "../features/biblioteca/pages/Sobre";
import Header from "../components/layout/Header";
import Login from "../features/auth/pages/Login";
import Cadastro from "../features/auth/pages/Cadastro";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/sobre" element={<Sobre />} />

        {/* Rotas do acervo */}
        <Route path="/acervo" element={<Acervo />} />
        <Route path="/livros/:id" element={<DetalhesLivro />} />

        {/* Cadastro de livros e exemplares */}
        <Route path="/cadastro-livro" element={<CadastroLivro />} />
        <Route path="/cadastro-exemplar" element={<CadastroExemplar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;