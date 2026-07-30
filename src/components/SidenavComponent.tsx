import { NavLink } from "react-router-dom";
import type { Tab } from "../types";

export default function SidenavComponent({
  items,
  role,
}: {
  items: Tab[];
  role: string;
}) {
  return (
    <div style={{ width: "13%" }} className="border d-flex flex-column p-3 ">
      {items.map((item) => (
        <div key={item.value}>
          <NavLink to={`/${role.toLowerCase()}/${item.value}`}>
            {({ isActive }) => (
              <h5 style={{ color: isActive ? "blue" : "black" }}>
                {item.name}
              </h5>
            )}
          </NavLink>
          <hr />
        </div>
      ))}
    </div>
  );
}
