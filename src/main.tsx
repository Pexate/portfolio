import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import WebScene from "./scene";

WebScene.instance.load();
WebScene.instance.render();
