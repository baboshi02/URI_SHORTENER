import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import "./App.css";
import Redirection from "./Redirection";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/:url" element={<Redirection />} />
      </Routes>
    </Router>
  </React.StrictMode>,
);
