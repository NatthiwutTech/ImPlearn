import React, { useState, useEffect } from "react";
import {
  createCategory,
  listCategory,
  removeCategory,
} from "../../api/Category";
import useEcomStore from "../../store/ecom-store";
import { toast } from "react-toastify";
import { Folder, Plus, Trash2, FolderOpen, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FormCategory = () => {
  const token = useEcomStore((state) => state.token);
  const [name, setName] = useState("");

  const categories = useEcomStore((state) => state.categories);
  const getCategory = useEcomStore((state) => state.getCategory);
  
  useEffect(() => {
    getCategory(token);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) {
      return toast.warning("กรุณากรอกชื่อหมวดหมู่");
    }
    try {
      const res = await createCategory(token, { name });
      toast.success(`เพิ่มหมวดหมู่ ${res.data.name} สำเร็จ!`);
      getCategory(token);
      setName("");
    } catch (err) {
      console.log(err);
      toast.error("เกิดข้อผิดพลาด!");
    }
  };

  const handleRemove = async (id) => {
    try {
      const res = await removeCategory(token, id);
      toast.success(`ลบ ${res.data.name} สำเร็จ`);
      getCategory(token);
    } catch (err) {
      console.log(err);
      toast.error("ไม่สามารถลบได้!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden mb-6"
        >
          <div className="bg-gradient-to-r from-[#133761] to-blue-600 p-6">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
                <FolderOpen className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">จัดการหมวดหมู่สินค้า</h1>
                <p className="text-blue-100 mt-1">เพิ่ม แก้ไข และลบหมวดหมู่สินค้า</p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ชื่อหมวดหมู่
                </label>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Folder className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#133761] focus:outline-none transition-colors bg-white shadow-sm"
                      type="text"
                      placeholder="กรอกชื่อหมวดหมู่..."
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="bg-gradient-to-r from-[#133761] to-blue-600 hover:from-[#0d2744] hover:to-blue-700 text-white font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                  >
                    <Plus size={20} />
                    เพิ่มหมวดหมู่
                  </motion.button>
                </div>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Categories List Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">รายการหมวดหมู่</h2>
              <span className="bg-gradient-to-r from-[#133761] to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                {categories.length} หมวดหมู่
              </span>
            </div>
          </div>

          <div className="p-6">
            {categories.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle size={32} className="text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium">ยังไม่มีหมวดหมู่</p>
                <p className="text-gray-400 text-sm mt-1">เพิ่มหมวดหมู่แรกของคุณเลย</p>
              </motion.div>
            ) : (
              <ul className="space-y-3">
                <AnimatePresence>
                  {categories.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-gradient-to-r from-white to-blue-50 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="bg-gradient-to-br from-[#133761] to-blue-600 p-2 rounded-lg">
                            <Folder className="text-white" size={20} />
                          </div>
                          <span className="font-semibold text-gray-800 text-lg">{item.name}</span>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.05, rotate: 5 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleRemove(item.id)}
                          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                        >
                          <Trash2 size={16} />
                          ลบ
                        </motion.button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FormCategory;