import React from "react";
import {
  FaBox,
  FaCog,
  FaHome,
  FaShoppingCart,
  FaSignOutAlt,
  FaTable,
  FaTruck,
  FaUsers,
} from "react-icons/fa";
import { NavLink } from "react-router";

const Sidebar = () => {
  const user = localStorage.getItem("user");
  const role = user ? JSON.parse(user).role : null;
  const menuItems =
    role === "admin"
      ? [
          {
            name: "Dashboard",
            path: "/admin-dashboard",
            icon: <FaHome />,
            bgColor: "bg-blue-500",
            isParent: true,
          },
          {
            name: "Categories",
            path: "/admin-dashboard/categories",
            icon: <FaTable />,
            bgColor: "bg-blue-700",
            isParent: false,
          },
          {
            name: "Products",
            path: "/admin-dashboard/products",
            icon: <FaBox />,
            bgColor: "bg-blue-900",
            isParent: false,
          },
          {
            name: "Suppliers",
            path: "/admin-dashboard/suppliers",
            icon: <FaTruck />,
            bgColor: "bg-blue-900",
            isParent: false,
          },
          {
            name: "Orders",
            path: "/admin-dashboard/orders",
            icon: <FaShoppingCart />,
            bgColor: "bg-blue-900",
            isParent: false,
          },
          {
            name: "Users",
            path: "/admin-dashboard/users",
            icon: <FaUsers />,
            bgColor: "bg-blue-900",
            isParent: false,
          },
          {
            name: "Profile",
            path: "/admin-dashboard/profile",
            icon: <FaCog />,
            bgColor: "bg-blue-900",
            isParent: false,
          },
          {
            name: "Logout",
            path: "/admin-dashboard/logout",
            icon: <FaSignOutAlt />,
            bgColor: "bg-blue-900",
            isParent: false,
          },
        ]
      : [
          {
            name: "Products",
            path: "/user-dashboard/products",
            icon: <FaBox />,
            bgColor: "bg-blue-900",
            isParent: true,
          },
          {
            name: "Orders",
            path: "/user-dashboard/orders",
            icon: <FaShoppingCart />,
            bgColor: "bg-blue-900",
            isParent: false,
          },

          {
            name: "Profile",
            path: "/user-dashboard/profile",
            icon: <FaCog />,
            bgColor: "bg-blue-900",
            isParent: false,
          },
          {
            name: "Logout",
            path: "/user-dashboard/logout",
            icon: <FaSignOutAlt />,
            bgColor: "bg-blue-900",
            isParent: false,
          },
        ];

  return (
    <div className="flex flex-col h-screen p-3 bg-gray-900  text-white w-19 md:w-64 shadow-lg fixed">
      <div className="h-16 flex justify-center">
        <span className="hidden md:block text-xl font-bold">Inventory MS</span>
        <span className="md:hidden text-xl font-bold">IMS</span>
      </div>
      <div>
        <ul className="space-y-2 p-2">
          {menuItems.map((item) => (
            <li key={item.name}>
              <div className="relative group">
                <NavLink
                  end={item.isParent}
                  className={({ isActive }) =>
                    isActive
                      ? "rounded-md p-2 flex items-center space-x-2" +
                        ` ${item.bgColor}`
                      : "p-2 flex items-center space-x-2 hover:bg-gray-700 rounded-md transition-all"
                  }
                  // title={item.name}
                  to={item.path}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="hidden md:block">{item.name}</span>
                </NavLink>
                <span
                  className="absolute left-full top-1/2 -translate-y-1/2 ml-2
                bg-gray-800 text-white text-xs rounded px-2 py-1 
                opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                >
                  {item.name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
