import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Home from "../features/home/Home";
import About from "../features/about/About";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
    ],
  },
]);

export default router;