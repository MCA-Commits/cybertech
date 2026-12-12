import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Community from "../community/Community.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Community />
  </StrictMode>,
);
