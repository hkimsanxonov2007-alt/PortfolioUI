import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Blog from "./pages/Blog";
import Content from "./companents/Content";
import Work from "./pages/Work";
import Contact from "./pages/Contact";

export const routerLinks = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Work />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);
