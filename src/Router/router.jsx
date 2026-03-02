import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import HomePage from "../Page/HomePage";
import DetailsMeal from "../Page/DetailsMeal";
import EditMeal from "../Page/EditMeal";
import AddMeal from "../Page/AddMeal";
import Shoping from "../Page/Shoping";
import Wallet from "../Page/Wallet";
import NotFound from "../Page/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/details-meal/:id", element: <DetailsMeal /> },
      { path: "/edit-meal/:id", element: <EditMeal /> },
      { path: "/add-meal/", element: <AddMeal /> },
      { path: "shoping", element: <Shoping /> },
      { path: "wallet", element: <Wallet /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
