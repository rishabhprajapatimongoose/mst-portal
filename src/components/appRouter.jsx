import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../layout/PublicLayout";
import HomePage from "../pages/home/HomePage";
import AuthLayout from "../layout/AuthLayout";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardLayout from "../layout/DashboardLayout";
import ProfilePage from "../pages/dashboard/ProfilePage";

const appRouter = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    element: <DashboardLayout />,
    children: [
      {
        path: "/dashboard",
        element: <ProfilePage />,
      },
    ],
  },
]);
export default appRouter;
