import { Outlet } from "react-router-dom";
import SidenavComponent from "../../components/SidenavComponent";
import useAuth from "../../hooks/useAuth";
import type { Tab } from "../../types";

export default function UserScreen() {
  const { currentUser } = useAuth();
  const tabs: Tab[] = [
    { name: "Dashboard", value: "dashboard" },
    {
      name: "My Library",
      value: "books",
    },
    {
      name: "Browse Books",
      value: "explore",
    },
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
