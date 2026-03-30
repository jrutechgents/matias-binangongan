import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { AngKwento } from "./pages/AngKwento";
import { Tradisyon } from "./pages/Tradisyon";
import { Fiesta } from "./pages/Fiesta";
import { Panalangin } from "./pages/Panalangin";
import { Community } from "./pages/Community";
import { Gallery } from "./pages/Gallery";
import { Admin } from "./pages/Admin";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "kwento", Component: AngKwento },
      { path: "tradisyon", Component: Tradisyon },
      { path: "fiesta", Component: Fiesta },
      { path: "panalangin", Component: Panalangin },
      { path: "community", Component: Community },
      { path: "gallery", Component: Gallery },
    ],
  },
  {
    path: "/admin",
    Component: Admin,
  },
]);
