import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/ecom-store";
import { getOrdersAdmin, getListAllUsers } from "../../api/admin";
import { listProduct } from "../../api/product";
import { numberFormat } from "../../utils/number";
import { dateFormat } from "../../utils/dateformat";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, ShoppingCart, Users, Package, DollarSign, Award, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const Dashboard = () => {
  const token = useEcomStore((state) => state.token);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSalesToday: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [ordersRes, usersRes, productsRes] = await Promise.all([
        getOrdersAdmin(token),
        getListAllUsers(token),
        listProduct(100),
      ]);

      setOrders(ordersRes.data);
      setUsers(usersRes.data);
      setProducts(productsRes.data);

      const today = new Date().toDateString();
      const todayOrders = ordersRes.data.filter(
        (order) => new Date(order.createdAt).toDateString() === today
      );

      const totalSalesToday = todayOrders.reduce(
        (sum, order) => sum + order.cartTotal,
        0
      );

      setStats({
        totalSalesToday,
        totalOrders: ordersRes.data.length,
        totalCustomers: usersRes.data.length,
        totalProducts: productsRes.data.length,
      });
      setLoading(false);
    } catch (err) {
      console.log("Error fetching dashboard data:", err);
      setLoading(false);
    }
  };

  const topSellingProducts = [...products]
    .sort((a, b) => (b.sold || 0) - (a.sold || 0))
    .slice(0, 3)
    .map((product) => ({
      name: product.title,
      sold: product.sold || 0,
      revenue: (product.sold || 0) * product.price,
    }));

  const salesByDate = {};
  orders.forEach((order) => {
    const date = dateFormat(order.createdAt);
    if (!salesByDate[date]) {
      salesByDate[date] = 0;
    }
    salesByDate[date] += order.cartTotal;
  });

  const chartData = Object.entries(salesByDate)
    .map(([date, total]) => ({
      date,
      sales: total,
    }))
    .sort((a, b) => {
      const dateA = new Date(a.date.split("/").reverse().join("-"));
      const dateB = new Date(b.date.split("/").reverse().join("-"));
      return dateA - dateB;
    });

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-slate-100 flex items-center justify-center">
        <Loader2 className="animate-spin text-[#133761]" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-2">ภาพรวมธุรกิจและยอดขาย</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-[#133761] to-blue-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold opacity-90">ยอดขายวันนี้</p>
                <p className="text-3xl font-bold mt-2">
                  {numberFormat(stats.totalSalesToday)}
                </p>
                <p className="text-xs opacity-75 mt-1">บาท</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <DollarSign size={32} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold opacity-90">คำสั่งซื้อทั้งหมด</p>
                <p className="text-3xl font-bold mt-2">{numberFormat(stats.totalOrders)}</p>
                <p className="text-xs opacity-75 mt-1">รายการ</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <ShoppingCart size={32} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold opacity-90">ลูกค้าทั้งหมด</p>
                <p className="text-3xl font-bold mt-2">{numberFormat(stats.totalCustomers)}</p>
                <p className="text-xs opacity-75 mt-1">คน</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <Users size={32} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold opacity-90">สินค้าทั้งหมด</p>
                <p className="text-3xl font-bold mt-2">{numberFormat(stats.totalProducts)}</p>
                <p className="text-xs opacity-75 mt-1">รายการ</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <Package size={32} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Sales Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-r from-[#133761] to-blue-600 p-3 rounded-xl">
                <TrendingUp className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">กราฟยอดขาย</h3>
            </div>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => `${numberFormat(value)} ฿`}
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      border: "none",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#133761"
                    strokeWidth={3}
                    dot={{ fill: "#133761", r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-72 flex items-center justify-center text-gray-400">
                ไม่มีข้อมูลการขาย
              </div>
            )}
          </motion.div>

          {/* Top Selling Products */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-r from-[#133761] to-blue-600 p-3 rounded-xl">
                <Award className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">สินค้าขายดี Top 3</h3>
            </div>
            {topSellingProducts.length > 0 ? (
              <div className="space-y-4">
                {topSellingProducts.map((product, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-gray-50 to-blue-50 p-4 rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-[#133761] to-blue-600 w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-800 mb-1">{product.name}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-600">จำนวน: <span className="font-semibold">{product.sold}</span></span>
                          <span className="text-[#133761] font-bold">{numberFormat(product.revenue)} ฿</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-40 flex items-center justify-center text-gray-400">
                ไม่มีข้อมูลการขาย
              </div>
            )}
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#133761] to-blue-600 p-6">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-xl">
                <ShoppingCart className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">คำสั่งซื้อล่าสุด</h3>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-blue-50 border-b-2 border-blue-200">
                  <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">Order ID</th>
                  <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">ลูกค้า</th>
                  <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">สินค้า</th>
                  <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">ยอดรวม</th>
                  <th className="py-4 px-4 text-left text-sm font-bold text-gray-700">วันที่</th>
                  <th className="py-4 px-4 text-center text-sm font-bold text-gray-700">สถานะ</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr key={order.id} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#133761]">
                      #{String(order.id).slice(0, 8).toUpperCase()}
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-gray-800">{order.orderedBy.email.split("@")[0]}</p>
                      <p className="text-xs text-gray-500">{order.orderedBy.address}</p>
                    </td>
                    <td className="py-4 px-4 text-sm">
                      {order.products?.map((p, i) => (
                        <div key={i} className="text-gray-700">
                          {p.product.title} x{p.count}
                        </div>
                      ))}
                    </td>
                    <td className="py-4 px-4 font-bold text-[#133761] text-lg">
                      {numberFormat(order.cartTotal)} ฿
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {dateFormat(order.createdAt)}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex justify-center">
                        <span className={`px-3 py-2 rounded-full text-xs font-bold border-2 ${getStatusColor(order.orderStatus)}`}>
                          {order.orderStatus}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;