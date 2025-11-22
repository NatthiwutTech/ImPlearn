import React from "react";
import TableUsers from "../../components/admin/TableUsers";
import { UserCog, Shield } from "lucide-react";
import { motion } from "framer-motion";

const Manage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-[#133761] to-blue-600 p-4 rounded-2xl shadow-xl">
              <UserCog className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                จัดการผู้ใช้งาน
              </h1>
              <p className="text-gray-600 mt-2 flex items-center gap-2">
                <Shield size={16} />
                ระบบจัดการและควบคุมสิทธิ์ผู้ใช้งาน
              </p>
            </div>
          </div>
        </motion.div>

        {/* Table Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <TableUsers />
        </motion.div>
      </div>
    </div>
  );
};

export default Manage;