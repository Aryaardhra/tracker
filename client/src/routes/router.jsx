import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Layout from "../layout/Layout";
import AddEquipment from "../pages/AddEquipment";
import EditEqipment from "../pages/EditEqipment";
import EquipmentList from "../pages/EquipmentList";
import Home from "../pages/Home";
import ListItems from "../pages/ListItems";
import Login from "../pages/Login";
import ProtectedRoute from "./ProtectedRoute";

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },

  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <Layout />,
        children: [
          { index: true, path: "/", element: <ListItems /> },
          {
            element: <ProtectedRoute />,
            children: [
              { path: "add-equipment", element: <AddEquipment /> },
              { path: "equipment/:id", element: <EditEqipment /> },
              { path: "equipment-list", element: <EquipmentList /> },
            ],
          },
        ],
      },
    ],
  },

  { path: "*", element: <>404 Not Found</> },
]);

export default router;
