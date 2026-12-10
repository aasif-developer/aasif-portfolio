import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Home from "../features/home/Home";
import About from "../features/about/About";
import Projects from "../features/projects/Projects";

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
      {
      path: "projects",
      element: <Projects />,
      },
    ],
  },
]);

export default router;