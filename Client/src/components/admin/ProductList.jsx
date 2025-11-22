import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/ecom-store";
import { deleteProduct } from "../../api/product";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { Pencil, Trash, Plus, Package, Loader2 } from "lucide-react";
import { numberFormat } from "../../utils/number";
import { dateFormat } from "../../utils/dateformat";
import { motion, AnimatePresence } from "framer-motion";

const ProductList = () => {
  const token = useEcomStore((state) => state.token);
  const getProduct = useEcomStore((state) => state.getProduct);
  const products = useEcomStore((state) => state.products);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    await getProduct(100);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("ต้องการลบสินค้านี้หรือไม่?")) {
      try {
        const res = await deleteProduct(token, id);
        toast.success("ลบสินค้าเรียบร้อยแล้ว");
        getProduct();
      } catch (err) {
        console.log(err);
        toast.error("เกิดข้อผิดพลาด!");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-[#133761] to-blue-600 p-4 rounded-2xl shadow-xl">
              <Package className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                รายการสินค้า
              </h1>
              <p className="text-gray-600 mt-2">จัดการสินค้าทั้งหมด</p>
            </div>
          </div>
          <Link
            to="/admin/product/add"
            className="bg-gradient-to-r from-[#133761] to-blue-600 hover:from-[#0d2744] hover:to-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 font-bold"
          >
            <Plus size={20} /> เพิ่มสินค้า
          </Link>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-[#133761]" size={48} />
          </div>
        ) : products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-16 text-center"
          >
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={32} className="text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium text-lg">ยังไม่มีสินค้า</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {products.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    {item.images.length > 0 ? (
                      <>
                        <img
                          src={item.images[0].url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package size={48} className="text-gray-300" />
                      </div>
                    )}
                    
                    {/* Stock Badge */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-md">
                      📦 {item.quantity}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col gap-3">
                    {/* Title */}
                    <h3 className="font-bold text-gray-800 line-clamp-2 text-sm h-10">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 text-xs line-clamp-2 h-9">
                      {item.description}
                    </p>

                    {/* Price */}
                    <div className="flex items-center gap-2 py-2">
                      <span className="text-2xl font-bold bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                        {numberFormat(item.price)}
                      </span>
                      <span className="text-sm text-gray-500">บาท</span>
                    </div>

                    {/* Info Grid */}
                    <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">ขายได้:</span>
                        <span className="font-bold text-green-600">{item.sold || 0} ชิ้น</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">อัปเดต:</span>
                        <span className="font-semibold text-gray-700">{dateFormat(item.updatedAt)}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-2">
                      <Link
                        to={`/admin/product/${item.id}`}
                        className="flex-1 bg-gradient-to-r from-[#133761] to-blue-600 hover:from-[#0d2744] hover:to-blue-700 text-white py-2 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md font-semibold text-sm"
                      >
                        <Pencil size={16} />
                        แก้ไข
                      </Link>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-2 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md font-semibold text-sm"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash size={16} />
                        ลบ
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;