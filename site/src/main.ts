import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./style.css";
import { mountPage } from "./page";

const root = document.querySelector<HTMLElement>("#app");
if (root) mountPage(root);
