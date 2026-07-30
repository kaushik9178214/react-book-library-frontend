import useAuth from "../../hooks/useAuth";

import SidenavComponent from "../../components/SidenavComponent";

import { Outlet } from "react-router-dom";
import type { Tab } from "../../types";

export default function AdminScreen() {
  const { currentUser } = useAuth();

  const tabs: Tab[] = [
    { name: "Dashboard", value: "dashboard" },
    {
      name: "Users",
      value: "users",
    },
    {
      name: "Books",
      value: "books",
    },
    { name: "Authors", value: "authors" },
    { name: "Categories", value: "categories" },
    {
      name: "Requests",
      value: "requests",
    },
  ];

  return (
    <div className="d-flex flex-grow-1 ">
      <SidenavComponent role={currentUser.role} items={tabs} />
      <div className="flex-grow-1 px-5 pt-2">
        <Outlet />
      </div>
    </div>
  );
}
