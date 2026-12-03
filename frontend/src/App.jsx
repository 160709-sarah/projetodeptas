import { useState } from "react";
import Livros from "./pages/Livros";
import Leitores from "./pages/Leitores";
import Emprestimos from "./pages/Emprestimos";

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState("livros");

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Sistema de Biblioteca</h1>

      <nav style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <button onClick={() => setAbaAtiva("livros")}>Livros</button>
        <button onClick={() => setAbaAtiva("leitores")}>Leitores</button>
        <button onClick={() => setAbaAtiva("emprestimos")}>Empréstimos</button>
      </nav>

      <hr />

      <main style={{ marginTop: "20px" }}>
        {abaAtiva === "livros" && <Livros />}
        {abaAtiva === "leitores" && <Leitores />}
        {abaAtiva === "emprestimos" && <Emprestimos />}
      </main>
    </div>
  );
}