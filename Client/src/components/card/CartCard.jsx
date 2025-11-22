import React from "react";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import useEcomStore from "../../store/ecom-store";
import { Link } from "react-router-dom";
import { numberFormat } from "../../utils/number";
import { motion, AnimatePresence } from "framer-motion";

const CartCard = () => {
  const carts = useEcomStore((state) => state.carts);
  const actionUpdateQuantity = useEcomStore(
    (state) => state.actionUpdateQuantity
  );
  const actionRemoveProduct = useEcomStore(
    (state) => state.actionRemoveProduct
  );
  const getTotalPrice = useEcomStore((state) => state.getTotalPrice);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-6">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
            <ShoppingBag className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold text-white">ตะกร้าสินค้า</h1>
        </div>
        {carts.length > 0 && (
          <div className="mt-3 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 inline-block">
            <span className="text-white font-semibold">{carts.length} รายการ</span>
          </div>
        )}
      </div>

      {/* Cart Items */}
      <div className="p-4 max-h-[500px] overflow-y-auto">
        <AnimatePresence>
          {carts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag size={32} className="text-gray-400" />
              </div>
              <p className="text-gray-500 font-medium">ตะกร้าว่างเปล่า</p>
            </motion.div>
          ) : (
            carts.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-br from-white to-gray-50 p-4 rounded-xl shadow-lg mb-3 border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-between mb-3">
                  <div className="flex gap-3 items-center flex-1">
                    {item.images && item.images.length > 0 ? (
                      <img
                        className="w-16 h-16 rounded-xl object-cover shadow-md ring-2 ring-white"
                        src={item.images[0].url}
                        alt={item.title}
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center shadow-md">
                        <span className="text-xs text-gray-500 font-medium">No Image</span>
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-800 truncate">{item.title}</p>
                      <p className="text-sm text-gray-500 truncate">{item.description}</p>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => actionRemoveProduct(item.id)}
                    className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-colors h-fit"
                  >
                    <Trash2 size={18} />
                  </motion.button>
                </div>

                <div className="flex justify-between items-center">
                  <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl px-1 py-1 flex items-center shadow-inner">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => actionUpdateQuantity(item.id, item.count - 1)}
                      className="px-3 py-2 bg-white rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all shadow-sm"
                    >
                      <Minus size={14} />
                    </motion.button>

                    <span className="px-4 font-bold text-gray-700">{item.count}</span>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => actionUpdateQuantity(item.id, item.count + 1)}
                      className="px-3 py-2 bg-white rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all shadow-sm"
                    >
                      <Plus size={14} />
                    </motion.button>
                  </div>

                  <div className="font-bold text-lg bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                    {numberFormat(item.price * item.count)}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Total & Checkout */}
      {carts.length > 0 && (
        <div className="p-4 border-t border-gray-200 bg-gradient-to-b from-white to-gray-50">
          <div className="flex justify-between items-center mb-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
            <span className="text-lg font-bold text-gray-700">ยอดรวมทั้งหมด</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
              {numberFormat(getTotalPrice())}
            </span>
          </div>

          <Link to="/cart">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-500 hover:to-blue-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              ดำเนินการชำระเงิน
            </motion.button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartCard;