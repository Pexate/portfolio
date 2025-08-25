import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import WebScene from "./scene";
import Main from "./screens/main";

//WebScene.instance.load();
//WebScene.instance.render();

createRoot(document.getElementById("main")).render(
  <StrictMode>
    <Main />
  </StrictMode>
);
