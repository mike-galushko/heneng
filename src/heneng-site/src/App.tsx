import { StrictMode } from "react";
import "./App.css";
import SiteLayout from "./components/site-layout/SiteLayout";
import { Provider } from "./components/ui/provider";

function App() {
  return (
    <StrictMode>
      <Provider forcedTheme="light" defaultTheme="light">
        <SiteLayout />
      </Provider>
    </StrictMode>
  );
}

export default App;
