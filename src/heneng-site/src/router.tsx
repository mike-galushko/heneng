import App from "./App";
import HomePage from "./pages/home-page/HomePage";
import RouteLinks from "./services/route-links";
import ProductsPage from "./pages/products-page/ProductsPage";
import AboutPage from "./pages/about-page/AboutPage";
import ContactsPage from "./pages/contacts-page/ContactsPage";
import ProductDetails from "./pages/details-page/ProductDetails";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: HomePage },
      { path: RouteLinks.Products, Component: ProductsPage },
      { path: RouteLinks.About, Component: AboutPage },
      { path: RouteLinks.Contacts, Component: ContactsPage },
      {
        path: RouteLinks.ProductDetails(":productId"),
        Component: ProductDetails,
        loader: async ({ params }) => {
          let data = params.teamId;
          return { name: data };
        },
      },
    ],
  },
]);
