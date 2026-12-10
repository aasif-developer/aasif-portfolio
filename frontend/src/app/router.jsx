
import { createBrowserRouter } from "react-router-dom";

import App from "./App";

// Page imports
import Home from "../features/home/Home";
import About from "../features/about/About";
import Projects from "../features/projects/Projects";
import Skills from "../features/skills/Skills";
import Experience from "../features/experience/Experience";
import Achievements from "../features/achievements/Achievements";
import Leadership from "../features/leadership/Leadership";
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
        path: "about",
        element: <About />,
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
        path: "leadership",
        element: <Leadership />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      { path: "resume",
         element: <Resume />,
      },
      
    ],
  },
]);

export default router;
