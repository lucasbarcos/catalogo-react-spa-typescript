import { Route, Routes } from "react-router-dom";
import { Encabezado } from "./components/Encabezado";
import { PiePagina } from "./components/PiePagina";
import { DetallePersonaje } from "./pages/DetallePersonaje";
import { Inicio } from "./pages/Inicio";
import { Login } from "./pages/Login";
import { PaginaNoEncontrada } from "./pages/PaginaNoEncontrada";

function App() {
  return (
    <div className="contenedor-app">
      <Encabezado />
      <main className="contenido-principal">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/item/:id" element={<DetallePersonaje />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>
      <PiePagina autor="Lucas Barcos" anio={new Date().getFullYear()} />
    </div>
  );
}

export default App;
