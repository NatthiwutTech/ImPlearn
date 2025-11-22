import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useEcomStore from "../store/ecom-store";
import {
  LayoutDashboard,
  UserCog,
  ShoppingBasket,
  ListOrdered,
  LogOut,
  Images,
  Menu,
  X,
  Grid3x3,
} from "lucide-react";

const LayoutAdmin = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const logout = useEcomStore((s) => s.logout);
  const toggleSidebar = () => setIsOpen(!isOpen);

  const navItems = [
    {
      name: "Dashboard",
      to: "/admin",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      name: "Manage",
      to: "/admin/manage",
      icon: <UserCog className="w-5 h-5" />,
    },
    {
      name: "Category",
      to: "/admin/category",
      icon: <Grid3x3 className="w-5 h-5" />,
    },
    {
      name: "Product",
      to: "/admin/product",
      icon: <ShoppingBasket className="w-5 h-5" />,
    },
    {
      name: "Orders",
      to: "/admin/orders",
      icon: <ListOrdered className="w-5 h-5" />,
    },
    {
      name: "Content",
      to: "/admin/content",
      icon: <Images className="w-5 h-5" />,
    },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Overlay สำหรับมือถือ */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 bg-gradient-to-b from-[#133761] to-blue-700 text-white w-64 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static transition-transform duration-300 ease-in-out z-50 flex flex-col shadow-2xl`}
      >
        {/* Header */}
        <div className="relative">
          <div className="h-20 bg-black bg-opacity-20 backdrop-blur-sm flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-20"></div>
            <h1 className="text-2xl font-bold tracking-wide relative z-10 flex items-center gap-2">
              Admin Panel
            </h1>
          </div>

          {/* Close button สำหรับมือถือ */}
          <button
            onClick={toggleSidebar}
            className="absolute top-4 right-4 md:hidden text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              end
              className={({ isActive }) =>
                isActive
                  ? "bg-white bg-opacity-20 backdrop-blur-sm rounded-xl text-white px-4 py-3 flex items-center gap-3 font-medium shadow-lg border border-white border-opacity-30 transition-all duration-200"
                  : "text-blue-100 px-4 py-3 hover:bg-white hover:bg-opacity-10 hover:text-white rounded-xl flex items-center gap-3 transition-all duration-200"
              }
              onClick={() => setIsOpen(false)}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout Section */}
        <div className="px-3 py-4 border-t border-white border-opacity-20">
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="w-full text-blue-100 px-4 py-3 hover:bg-red-500 hover:bg-opacity-20 hover:text-white rounded-xl flex items-center gap-3 transition-all duration-200 group"
          >
            <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-gradient-to-r from-blue-700 to-blue-500 text-white flex items-center justify-between md:hidden p-4 shadow-lg">
          <button
            className="p-2 rounded-lg bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 transition-all"
            onClick={toggleSidebar}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="font-bold text-lg tracking-wide">Admin Dashboard</div>
          <div className="w-10"></div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 md:p-8">
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 min-h-full border border-gray-100">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LayoutAdmin;
