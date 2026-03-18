import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { Toaster } from "sonner";
import "./styles/principal/index.css";
import App from "./app/principal/Principal.tsx";
import { AddCategory } from "./app/principal/components/categoriaNueva.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Toaster richColors />
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/nueva-categoria" element={<AddCategory />} />
    </Routes>
  </BrowserRouter>
);
