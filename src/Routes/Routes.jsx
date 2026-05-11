import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import Books from "../pages/Books/Books";
import BookDetails from "../pages/Books/BookDetails";
import Collections from "../pages/Collections/Collections";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => fetch("data.json"),
        path: "/",
        Component: Home,
      },
      {
        path: "/books",
        loader: () => fetch("data.json"),
        Component: Books,
      },
      {
        path: '/bookDetails/:id',
        loader: () => fetch("data.json"),
        Component: BookDetails
      },
      {
        path: '/collections',
        Component: Collections
      },
    ],
  },
]);
