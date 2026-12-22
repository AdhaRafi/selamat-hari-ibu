import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HariIbuCard } from "./components/HariIbuCard";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="hari-ibu-root min-h-dvh">
      <HariIbuCard assetBase="./" />
    </div>
  </StrictMode>,
);
