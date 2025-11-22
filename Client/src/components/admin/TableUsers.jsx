import React, { useState, useEffect } from "react";
import { getListAllUsers } from "../../api/admin";
import useEcomStore from "../../store/ecom-store";
import { changeUserStatus, changeUserRole } from "../../api/admin";
import { toast } from "react-toastify";
import { Users, Mail, Shield, Power, Settings, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TableUsers = () => {
  const token = useEcomStore((state) => state.token);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    handleGetUsers(token);
  }, []);

  const handleGetUsers = (token) => {
    setLoading(true);
    getListAllUsers(token)
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const handleChangeUserStatus = (userId, userStatus) => {
    const value = {
      id: userId,
      enabled: !userStatus,
    };
    changeUserStatus(token, value)
      .then((res) => {
        handleGetUsers(token);
        toast.success("อัพเดทสถานะสำเร็จ!");
      })
      .catch((err) => {
        console.log(err);
        toast.error("เกิดข้อผิดพลาด!");
      });
  };

  const handleChangeUserRole = (userId, userRole) => {
    const value = {
      id: userId,
      role: userRole,
    };
    changeUserRole(token, value)
      .then((res) => {
        handleGetUsers(token);
        toast.success("อัพเดทบทบาทสำเร็จ!");
      })
      .catch((err) => {
        console.log(err);
        toast.error("เกิดข้อผิดพลาด!");
      });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="animate-spin text-[#133761]" size={48} />
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#133761] to-blue-600 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Users className="text-white" size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">จัดการผู้ใช้งาน</h2>
              <p className="text-blue-100 text-sm mt-1">ควบคุมสิทธิ์และสถานะผู้ใช้</p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
            <span className="text-white font-bold">{users.length} ผู้ใช้</span>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        {users.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={32} className="text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">ไม่พบผู้ใช้งาน</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-blue-50 border-b-2 border-blue-200">
                <th className="py-4 px-6 text-left text-sm font-bold text-gray-700">#</th>
                <th className="py-4 px-6 text-left text-sm font-bold text-gray-700">
                  <div className="flex items-center gap-2">
                    <Mail size={16} />
                    อีเมล
                  </div>
                </th>
                <th className="py-4 px-6 text-left text-sm font-bold text-gray-700">
                  <div className="flex items-center gap-2">
                    <Shield size={16} />
                    บทบาท
                  </div>
                </th>
                <th className="py-4 px-6 text-left text-sm font-bold text-gray-700">
                  <div className="flex items-center gap-2">
                    <Power size={16} />
                    สถานะ
                  </div>
                </th>
                <th className="py-4 px-6 text-center text-sm font-bold text-gray-700">
                  <div className="flex items-center justify-center gap-2">
                    <Settings size={16} />
                    จัดการ
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence>
                {users?.map((el, i) => (
                  <motion.tr
                    key={el.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors"
                  >
                    <td className="py-4 px-6 font-semibold text-gray-600">{i + 1}</td>
                    
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-[#133761] to-blue-600 w-10 h-10 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {el.email.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-gray-800">{el.email}</span>
                      </div>
                    </td>

                    <td className="py-4 px-6">
                      <select
                        onChange={(e) => handleChangeUserRole(el.id, e.target.value)}
                        value={el.role}
                        className="px-4 py-2 bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold rounded-xl shadow-md hover:from-[#0d2744] hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-300 cursor-pointer"
                      >
                        <option value="user" className="bg-white text-gray-800">👤 User</option>
                        <option value="admin" className="bg-white text-gray-800">👑 Admin</option>
                      </select>
                    </td>

                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold ${
                          el.enabled
                            ? "bg-green-100 text-green-700 border-2 border-green-300"
                            : "bg-red-100 text-red-700 border-2 border-red-300"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
                        {el.enabled ? "เปิดใช้งาน" : "ปิดใช้งาน"}
                      </span>
                    </td>

                    <td className="py-4 px-6">
                      <div className="flex justify-center">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`px-6 py-2 rounded-xl shadow-md font-semibold transition-all duration-300 flex items-center gap-2 ${
                            el.enabled
                              ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white"
                              : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                          }`}
                          onClick={() => handleChangeUserStatus(el.id, el.enabled)}
                        >
                          <Power size={16} />
                          {el.enabled ? "ปิดการใช้งาน" : "เปิดการใช้งาน"}
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TableUsers;