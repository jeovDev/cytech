import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { NavLink, Outlet } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="bg-white text-slate-950 flex items-center justify-between px-5 py-2 border-b border-gray-50">
        <ul className="flex gap-5 text-lg bg-gray-200 p-1 px-3 rounded-md">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `cursor-pointer p-2 px-4 rounded-md ${
                isActive ? "bg-white shadow-2xl" : "bg-gray-200"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/alerts"
            className={({ isActive }) =>
              `cursor-pointer p-2 px-4 rounded-md ${
                isActive ? "bg-white shadow-2xl" : "bg-gray-200"
              }`
            }
          >
            Alerts
          </NavLink>

          <NavLink
            to="/tenants"
            className={({ isActive }) =>
              `cursor-pointer p-2 px-4 rounded-md ${
                isActive ? "bg-white shadow-2xl" : "bg-gray-200"
              }`
            }
          >
            Tenants
          </NavLink>
        </ul>
      </div>
      <div className="Outlet bg-gray-50  px-14 p-5">
        <Outlet />
      </div>
    </>
  );
}

export default App;
