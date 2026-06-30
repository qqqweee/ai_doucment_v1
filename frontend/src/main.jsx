import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Lenis from "lenis";

import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext";

const lenis = new Lenis({
  autoRaf: true,
  duration: 1.1,
  smoothWheel: true,
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
