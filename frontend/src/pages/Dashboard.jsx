import React from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";

const Dashboard = () => {
  return (
    <div>
      <div className="flex index-1">
        <Sidebar />
        <div className="flex-1 ml-19 md:ml-64 min-h-screen">
          <Outlet />
        </div>
        <div className="fixed right-0  left-19 md:left-64 bottom-0">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
