import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import InvalidRoute from "../pages/Error";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import About from "../pages/About";
import Register from "../pages/Register";
import Login from "../pages/Login";
import RecoverPassword from "../pages/RecoverPassword";
import { Dashboard } from "../pages/Dashboard";
import Logout from "../pages/Logout";
import { PreventExposed } from "../components/controlRoutes/PreventExposed";
import SubLayout from "../layouts/SubLayout";
import { ProtectSensitive } from "../components/controlRoutes/ProtectSensitive";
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
          element: (
            <PreventExposed>
              <SubLayout />
            </PreventExposed>
          ),
          children: [
            { path: "register", element: <Register /> },
            { path: "login", element: <Login /> },
            { path: "password/recover", element: <RecoverPassword /> },
            { path: "logout", element: <Logout /> },
          ],
        },
        {
          path: "in",
          element: (
            <ProtectSensitive>
              <SubLayout />
            </ProtectSensitive>
          ),
          children: [
            {
              path: "dashboard",
              element: <ProtectSensitive children={<Dashboard />} />,
            },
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
