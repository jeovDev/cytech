import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Dashboard from "../Pages/Dashboard";
import Alerts from "../Pages/Alerts";
import Tenants from "../Pages/Tenants";

const RouterConfig = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
      },
      {
        path: "/alerts",
        element: <Alerts />,
      },
      {
        path: "/tenants",
        element: <Tenants />,
      },
    ],
  },
]);
export default RouterConfig;
