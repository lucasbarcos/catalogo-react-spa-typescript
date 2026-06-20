import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { FavoritosProvider } from "./context/FavoritosProvider";
import { TemaProvider } from "./context/TemaProvider";
import "./index.css";

const rootElement = document.getElementById("root");

if (rootElement !== null) {
  createRoot(rootElement).render(
    <StrictMode>
      <BrowserRouter>
        <TemaProvider>
          <FavoritosProvider>
            <App />
          </FavoritosProvider>
        </TemaProvider>
      </BrowserRouter>
    </StrictMode>,
  );
}
