import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AddCoffee from "./components/AddCoffee.jsx";
import UpdateCoffee from "./components/UpdateCoffee.jsx";
import Layout from "./layout/Layout.jsx";
import FormLayout from "./layout/FormLayout.jsx";
import ViewCoffee from "./components/ViewCoffee.jsx";
import SignIn from "./components/SignIn.jsx";
import SignUp from "./components/SignUp.jsx";
import AuthProvider from "./provider/AuthProvider.jsx";
import Users from "./components/Users.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <App />,
        loader: () => fetch("http://localhost:5000/coffee"),
      },
    ],
  },
  {
    path: "/coffee",
    element: <FormLayout></FormLayout>,
    children: [
      {
        path: "/coffee/addCoffee",
        element: <AddCoffee />,
      },
      {
        path: "/coffee/:id",
        element: <UpdateCoffee />,
        loader: ({ params }) =>
          fetch(`http://localhost:5000/coffee/${params.id}`),
      },

      {
        path: "/coffee/view/:id",
        element: <ViewCoffee />,
        loader: ({ params }) =>
          fetch(`http://localhost:5000/coffee/${params.id}`),
      },

      {
        path: "/coffee/register",
        element: <SignIn />,
        //loader: ({params}) => fetch(`http://localhost:5000/coffee/${params.id}`)
      },

      {
        path: "/coffee/login",
        element: <SignUp />,
        //loader: ({params}) => fetch(`http://localhost:5000/coffee/${params.id}`)
      },

      {
        path: "/coffee/users",
        element: <Users />,
        loader: () => fetch(`http://localhost:5000/users`)
      },

      
    ],
  },
  {
    path: "/addCoffee",
    element: <AddCoffee />,
  },
  {
    path: "/coffee/:id",
    element: <UpdateCoffee />,
    loader: ({ params }) => fetch(`http://localhost:5000/coffee/${params.id}`),
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
