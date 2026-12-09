import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

import "@progress/kendo-theme-default/dist/all.css";
import "@xm-package-katana-ui/katana-theme/assets/custom.min.css";
import "./dark-theme.css";
import "./main.css";
import { PageTitleProvider } from "./ReusableMaterial/Context/pageTitleContext.tsx";
import { ETheme, KatanaTheme } from "@xm-package-katana-ui/katana-theme";
import { AlertProvider } from "@xm-package-katana-ui/alerts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <KatanaTheme initialTheme={ETheme.LIGHT}>
      <PageTitleProvider>
        <AlertProvider>
          <App />
        </AlertProvider>
      </PageTitleProvider>
    </KatanaTheme>
  </StrictMode>,
);
