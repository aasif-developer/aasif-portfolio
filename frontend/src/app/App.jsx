import { Outlet } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";

import "../styles/App.css";

function App() {
  return (
    <PageLayout>
      <Outlet />
    </PageLayout>
  );
}

export default App;