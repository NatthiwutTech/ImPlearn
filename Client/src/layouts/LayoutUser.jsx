import React from "react";
import { Outlet } from "react-router-dom";
import MainNav from "../components/MainNav";

const LayoutUser = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <MainNav />

      <main className="h-full px-4 mt-4 mx-auto max-w-7xl">
        <div className="px-2 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default LayoutUser;
