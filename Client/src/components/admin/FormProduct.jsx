import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/ecom-store";
import { createProduct } from "../../api/product";
import { toast } from "react-toastify";
import Uploadfile from "./Uploadfile";
import { useNavigate } from "react-router-dom";
import { Package, Save, X } from "lucide-react";
import { motion } from "framer-motion";

const initialState = {
  title: "",
  description: "",
  price: 0,
  quantity: 0,
  categoryId: "",
  images: [],
};

const FormProduct = () => {
  const navigate = useNavigate();
  const token = useEcomStore((state) => state.token);
  const getCategory = useEcomStore((state) => state.getCategory);
  const categories = useEcomStore((state) => state.categories);
  const getProduct = useEcomStore((state) => state.getProduct);

  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCategory();
  }, []);

  const handleOnChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await createProduct(token, form);
      toast.success(`เพิ่มสินค้า ${res.data.title} สำเร็จ`);
      setForm(initialState);
      getProduct();
      navigate("/admin/product");
    } catch (err) {
      console.log(err);
      toast.error("เพิ่มสินค้าล้มเหลว");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-[#133761] to-blue-600 p-4 rounded-2xl shadow-xl">
              <Package className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                เพิ่มสินค้าใหม่
              </h1>
              <p className="text-gray-600 mt-2">กรอกข้อมูลสินค้าให้ครบถ้วน</p>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                ชื่อสินค้า <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#133761] transition-colors"
                value={form.title}
                onChange={handleOnChange}
                placeholder="กรอกชื่อสินค้า..."
                name="title"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                รายละเอียด
              </label>
              <textarea
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#133761] transition-colors"
                value={form.description}
                onChange={handleOnChange}
                placeholder="กรอกรายละเอียดสินค้า..."
                name="description"
                rows="4"
              />
            </div>

            {/* Price & Quantity */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  ราคา (บาท) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#133761] transition-colors"
                  value={form.price}
                  onChange={handleOnChange}
                  placeholder="0"
                  name="price"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  จำนวน (ชิ้น) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#133761] transition-colors"
                  value={form.quantity}
                  onChange={handleOnChange}
                  placeholder="0"
                  name="quantity"
                  required
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                หมวดหมู่ <span className="text-red-500">*</span>
              </label>
              <select
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#133761] transition-colors cursor-pointer"
                name="categoryId"
                onChange={handleOnChange}
                required
                value={form.categoryId}
              >
                <option value="" disabled>
                  เลือกหมวดหมู่
                </option>
                {categories.map((item, index) => (
                  <option key={index} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Images */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                รูปภาพสินค้า
              </label>
              <div className="bg-gray-50 rounded-xl p-4 border-2 border-dashed border-gray-300">
                <Uploadfile form={form} setForm={setForm} />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-[#133761] to-blue-600 hover:from-[#0d2744] hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-bold flex items-center justify-center gap-2"
              >
                <Save size={20} />
                {loading ? "กำลังบันทึก..." : "เพิ่มสินค้า"}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => navigate("/admin/product")}
                className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded-xl shadow-lg transition-all duration-300 font-bold flex items-center gap-2"
              >
                <X size={20} />
                ยกเลิก
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default FormProduct;