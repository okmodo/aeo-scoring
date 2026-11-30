import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { ReportDesign } from "./report-design/ReportDesign";
const isSampleReport = ["/report-design", "/report-design/"].includes(window.location.pathname);
if (isSampleReport) document.title = "Answerable — sample AEO report";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {isSampleReport ? <ReportDesign /> : <App />}
  </React.StrictMode>,
);
