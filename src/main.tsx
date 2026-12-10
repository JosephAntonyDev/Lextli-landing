import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initialLocale, loadCatalog } from "./i18n";
import "./brand.css";
import "./styles.css";
import "./language-picker.css";
import "./localization.css";

const root = ReactDOM.createRoot(document.getElementById("root")!);
// Spanish needs no download. Another language is fetched before the first
// paint, so the page never flashes Spanish first; if that fails, it shows
// Spanish.
loadCatalog(initialLocale())
  .catch(() => undefined)
  .then(() =>
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    ),
  );
