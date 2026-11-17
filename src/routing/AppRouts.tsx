import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout/MainLayout";
import HomePage from "../pages/HomePage/HomePage";
import ProfilePage from "../pages/ProfilePage/ProfilePage";
import NotFound from "../pages/NotFound/NotFound";
import AuthLayout from "../layouts/AuthLayout/AuthLayout";
import LoginPage from "../pages/Auth/LoginPage/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage/RegisterPage";
import Notification from "../pages/Notigication/Notification";
import ProtectedRouts from "./ProtectedRouts";
import ProtectedAuthRouts from "./ProtectedAuthRouts";
import PostDetails from "../pages/PostDetails/PostDetails";

export const router = createBrowserRouter([
  {
    element: <ProtectedRouts />,
    children: [
      {
        path: "",
        element: <MainLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: "home", element: <HomePage /> },
          { path: "post/:postId", element: <PostDetails /> },
          { path: "profile/:userId", element: <ProfilePage /> },
          { path: "notification", element: <Notification /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },

  {
    element: <ProtectedAuthRouts />,
    children: [
      {
        path: "auth",
        element: <AuthLayout />,
        children: [
          { index: true, element: <LoginPage /> },
          { path: "login", element: <LoginPage /> },
          { path: "register", element: <RegisterPage /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
]);
