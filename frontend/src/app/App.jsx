import { Outlet } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import ScrollToTop from "../components/layout/ScrollToTop";

import "../styles/App.css";

function App() {
  return (
    <PageLayout>
      <ScrollToTop />
      <Outlet />
    </PageLayout>
  );
}

export default App;