import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useEcomStore from "../store/ecom-store";
import {
  ChevronDown,
  ShoppingCart,
  User,
  LogOut,
  History,
  Store,
  Home,
  Menu,
  X,
} from "lucide-react";

function MainNav() {
  const carts = useEcomStore((s) => s.carts);
  const user = useEcomStore((s) => s.user);
  const logout = useEcomStore((s) => s.logout);
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-[#133761] to-blue-600 shadow-lg sticky top-0 z-50">
      <div className="mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          {/* Logo & Main Menu */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Store className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-white hidden sm:block">
                ImPlearn
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 border border-white border-opacity-30"
                    : "text-blue-100 hover:bg-white hover:bg-opacity-10 hover:text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all"
                }
              >
                <Home className="w-4 h-4" />
                Home
              </NavLink>

              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  isActive
                    ? "bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 border border-white border-opacity-30"
                    : "text-blue-100 hover:bg-white hover:bg-opacity-10 hover:text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all"
                }
              >
                <Store className="w-4 h-4" />
                Shop
              </NavLink>

              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive
                    ? "bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 border border-white border-opacity-30 relative"
                    : "text-blue-100 hover:bg-white hover:bg-opacity-10 hover:text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all relative"
                }
              >
                <ShoppingCart className="w-4 h-4" />
                Cart
                {carts.length > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 min-w-5 px-2 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg animate-pulse">
                    {carts.length}
                  </span>
                )}
              </NavLink>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* User Menu / Auth Buttons */}
          {user ? (
            <div className="hidden md:flex items-center gap-4 relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all border border-white border-opacity-30"
              >
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-white font-medium hidden lg:block max-w-32 truncate">
                  {user.email}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-white transition-transform ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <>
                  {/* Overlay */}
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsDropdownOpen(false)}
                  />

                  {/* Dropdown Menu */}
                  <div className="absolute right-0 top-14 bg-white rounded-xl shadow-2xl overflow-hidden min-w-48 border border-gray-100 z-50">
                    <div className="px-4 py-3 bg-gradient-to-r from-[#133761] to-blue-600">
                      <p className="text-sm text-blue-100 font-medium">
                        ลงชื่อเข้าใช้ด้วย
                      </p>
                      <p className="text-white font-bold truncate">
                        {user.email}
                      </p>
                    </div>

                    <Link
                      to="/user/history"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-gray-700 border-b border-gray-100"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <History className="w-5 h-5 text-blue-600" />
                      <span className="font-medium">ประวัติการสั่งซื้อ</span>
                    </Link>

                    <button
                      onClick={() => {
                        logout();
                        setIsDropdownOpen(false);
                        navigate("/login");
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors text-gray-700"
                    >
                      <LogOut className="w-5 h-5 text-red-600" />
                      <span className="font-medium">ออกจากระบบ</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <NavLink
                to="/register"
                className="text-blue-100 hover:bg-white hover:bg-opacity-10 hover:text-white px-4 py-2 rounded-lg font-medium transition-all"
              >
                Register
              </NavLink>
              <NavLink
                to="/login"
                className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg font-bold transition-all shadow-lg"
              >
                Login
              </NavLink>
            </div>
          )}
        </div>

        {/* Mobile menu panel */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white font-medium"
                  : "block px-4 py-3 rounded-lg text-white hover:bg-white hover:bg-opacity-10 font-medium transition-all"
              }
              onClick={() => setIsOpen(false)}
            >
              <div className="flex items-center gap-3">
                <Home className="w-5 h-5" />
                Home
              </div>
            </NavLink>

            <NavLink
              to="/shop"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white font-medium"
                  : "block px-4 py-3 rounded-lg text-white hover:bg-white hover:bg-opacity-10 font-medium transition-all"
              }
              onClick={() => setIsOpen(false)}
            >
              <div className="flex items-center gap-3">
                <Store className="w-5 h-5" />
                Shop
              </div>
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white font-medium"
                  : "block px-4 py-3 rounded-lg text-white hover:bg-white hover:bg-opacity-10 font-medium transition-all"
              }
              onClick={() => setIsOpen(false)}
            >
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5" />
                Cart
                {carts.length > 0 && (
                  <span className="inline-flex items-center justify-center h-5 min-w-5 px-2 rounded-full bg-red-500 text-white text-xs font-bold">
                    {carts.length}
                  </span>
                )}
              </div>
            </NavLink>

            {user ? (
              <>
                <div className="px-4 py-3 border-t border-white border-opacity-20 mt-2">
                  <p className="text-blue-100 text-sm font-medium mb-1">
                    ลงชื่อเข้าใช้ด้วย
                  </p>
                  <p className="text-white font-bold truncate">{user.email}</p>
                </div>

                <Link
                  to="/user/history"
                  className="block px-4 py-3 rounded-lg text-white hover:bg-white hover:bg-opacity-10 font-medium transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <History className="w-5 h-5" />
                    ประวัติการสั่งซื้อ
                  </div>
                </Link>

                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                    navigate("/login");
                  }}
                  className="w-full text-left block px-4 py-3 rounded-lg text-white hover:bg-red-500 hover:bg-opacity-20 font-medium transition-all"
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="w-5 h-5" />
                    ออกจากระบบ
                  </div>
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/register"
                  className="block px-4 py-3 rounded-lg text-white hover:bg-white hover:bg-opacity-10 font-medium transition-all mt-2 border-t border-white border-opacity-20"
                  onClick={() => setIsOpen(false)}
                >
                  Register
                </NavLink>
                <NavLink
                  to="/login"
                  className="block px-4 py-3 rounded-lg bg-white text-blue-600 hover:bg-blue-50 font-bold transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </NavLink>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default MainNav;
