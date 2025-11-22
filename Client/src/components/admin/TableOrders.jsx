import React, { useEffect, useState } from "react";
import { getOrdersAdmin, changeOrderStatus } from "../../api/admin";
import useEcomStore from "../../store/ecom-store";
import { toast } from "react-toastify";
import { numberFormat } from "../../utils/number";
import { dateFormat } from "../../utils/dateformat";
import { Package, User, Calendar, ShoppingBag, DollarSign, TrendingUp, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TableOrders = () => {
  const token = useEcomStore((state) => state.token);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    handleGetOrder(token);
  }, []);

  const handleGetOrder = (token) => {
    setLoading(true);
    getOrdersAdmin(token)
      .then((res) => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const handleChangeOrderStatus = (token, orderId, orderStatus) => {
    changeOrderStatus(token, orderId, orderStatus)
      .then((res) => {
        toast.success("อัพเดทสถานะสำเร็จ!");
        handleGetOrder(token);
      })
      .catch((err) => {
        console.log(err);
        toast.error("เกิดข้อผิดพลาด!");
      });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Not Process":
        return "bg-gray-100 text-gray-700 border-gray-300";
      case "Processing":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "Completed":
        return "bg-green-100 text-green-700 border-green-300";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Not Process":
        return "⏳";
      case "Processing":
        return "🔄";
      case "Completed":
        return "✅";
      case "Cancelled":
        return "❌";
      default:
        return "⏳";
    }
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
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
            <Package className="text-white" size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">คำสั่งซื้อทั้งหมด</h2>
            <p className="text-blue-100 text-sm mt-1">จัดการและติดตามคำสั่งซื้อ</p>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={32} className="text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">ยังไม่มีคำสั่งซื้อ</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-blue-50 border-b-2 border-blue-200">
                <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">#</th>
                <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    ผู้สั่งซื้อ
                  </div>
                </th>
                <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    วันที่
                  </div>
                </th>
                <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={16} />
                    สินค้า
                  </div>
                </th>
                <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} />
                    ยอดรวม
                  </div>
                </th>
                <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} />
                    สถานะ
                  </div>
                </th>
                <th className="py-4 px-4 text-center text-sm font-bold text-gray-700">จัดการ</th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence>
                {orders?.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors"
                  >
                    <td className="py-4 px-4 font-semibold text-gray-600">{index + 1}</td>
                    
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        <p className="font-semibold text-gray-800">{item.orderedBy.email}</p>
                        <p className="text-sm text-gray-500">{item.orderedBy.address}</p>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-sm text-gray-600">
                      {dateFormat(item.createdAt)}
                    </td>

                    <td className="py-4 px-4">
                      <ul className="space-y-1">
                        {item.products?.map((product, idx) => (
                          <li key={idx} className="text-sm">
                            <span className="font-medium text-gray-800">{product.product.title}</span>
                            <span className="text-gray-500 ml-2">
                              {product.count} x {numberFormat(product.product.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </td>

                    <td className="py-4 px-4">
                      <span className="font-bold text-lg bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                        {numberFormat(item.cartTotal)}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-bold border-2 ${getStatusColor(item.orderStatus)}`}>
                        <span>{getStatusIcon(item.orderStatus)}</span>
                        {item.orderStatus}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <select
                        value={item.orderStatus}
                        onChange={(e) =>
                          handleChangeOrderStatus(token, item.id, e.target.value)
                        }
                        className="w-full px-4 py-2 bg-gradient-to-r from-[#133761] to-blue-600 text-white font-semibold rounded-xl shadow-md hover:from-[#0d2744] hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-300 cursor-pointer"
                      >
                        <option value="Not Process" className="bg-white text-gray-800">ยังไม่ดำเนินการ</option>
                        <option value="Processing" className="bg-white text-gray-800">กำลังดำเนินการ</option>
                        <option value="Completed" className="bg-white text-gray-800">เสร็จสิ้น</option>
                        <option value="Cancelled" className="bg-white text-gray-800">ยกเลิก</option>
                      </select>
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

export default TableOrders;