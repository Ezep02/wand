import ReactDOM from "react-dom/client";
import "./index.css"
import AppRouter from "./routes";
import "highlight.js/styles/github-dark.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <AppRouter />
);
