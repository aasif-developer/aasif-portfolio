
import { createBrowserRouter } from "react-router-dom";

import App from "./App";

// Page imports
import Home from "../features/home/Home";
import Projects from "../features/projects/Projects";
import Skills from "../features/skills/Skills";
import Experience from "../features/experience/Experience";
import Achievements from "../features/achievements/Achievements";
import Contact from "../features/contact/Contact";
import Resume from "../features/resume/Resume";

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
        path: "projects",
        element: <Projects />,
      },
      {
        path: "skills",
        element: <Skills />,
      },
      {
        path: "experience",
        element: <Experience />,
      },
      {
        path: "achievements",
        element: <Achievements />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "resume",
        element: <Resume />,
      },
    ],
  },
]);

export default router;
