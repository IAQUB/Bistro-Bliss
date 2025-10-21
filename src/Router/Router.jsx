
import { createBrowserRouter } from "react-router-dom";
import Home from "../Component/Home";
import About from "../Component/About";
import Menu from "../Component/Menu";
import Pages from "../Component/Pages";
import Contact from "../Component/Contact";
import Layout from "../Layout/Layout";



export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children:[
      {
    path: "/",
    element: <Home/>,
  },
      {
    path: "/about",
    element: <About/>,
  },
  {
    path: "/menu",
    element: <Menu/>,
  },
  {
    path: "/pages",
    element: <Pages/>,
  },
  {
    path: "/contact",
    element: <Contact/>,
  },
    ]
  }
]);
