import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// This is the ONE file that boots the entire app. Break this and
// literally nothing works. Handle with care. 😬
import "./theme.css"; // our homemade dark theme, applied globally

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
