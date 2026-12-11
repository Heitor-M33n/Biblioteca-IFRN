
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
  return <h1>SIABI — Biblioteca IFRN</h1>;
}

function Acervo() {
  return <h1>Acervo de livros</h1>;
}

function Login() {
  return <h1>Login</h1>;
}

function Cadastro() {
  return <h1>Cadastro</h1>;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/acervo" element={<Acervo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
