import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import StreamList from "./StreamList";
import "./StreamList.css";

const root = createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <StreamList />
  </BrowserRouter>
);
