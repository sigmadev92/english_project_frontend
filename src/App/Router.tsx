import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import InvalidRoute from "../pages/Error";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import About from "../pages/About";
import Register from "../pages/Register";
import Login from "../pages/Login";
import RecoverPassword from "../pages/RecoverPassword";
const CustomRouter = () => {
  const router = createBrowserRouter([
    {
      path: "",
      element: <RootLayout />,
      errorElement: <InvalidRoute />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "out",
          children: [
            { path: "register", element: <Register /> },
            { path: "login", element: <Login /> },
            { path: "password/recover", element: <RecoverPassword /> },
          ],
        },
        {
          path: "contact",
          element: <Contact />,
        },
        {
          path: "about",
          element: <About />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default CustomRouter;
