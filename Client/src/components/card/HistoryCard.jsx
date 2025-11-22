import React, { useState, useEffect } from "react";
import { Package, Calendar, ShoppingBag, Receipt, Clock } from "lucide-react";

// Mock functions - แทนที่ด้วย API จริงของคุณ
const getOrders = (token) => {
  return Promise.resolve({
    data: {
      orders: [
        {
          id: 1,
          orderStatus: "Completed",
          updatedAt: "2024-01-15T10:30:00",
          cartTotal: 1500,
          products: [
            { product: { title: "สินค้าตัวอย่าง 1", price: 500 }, count: 2 },
            { product: { title: "สินค้าตัวอย่าง 2", price: 500 }, count: 1 }
          ]
        },
        {
          id: 2,
          orderStatus: "Processing",
          updatedAt: "2024-01-20T14:20:00",
          cartTotal: 2500,
          products: [
            { product: { title: "สินค้าตัวอย่าง 3", price: 1000 }, count: 1 },
            { product: { title: "สินค้าตัวอย่าง 4", price: 1500 }, count: 1 }
          ]
        }
      ]
    }
  });
};

const dateFormat = (date) => {
  return new Date(date).toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const numberFormat = (num) => {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB'
  }).format(num);
};

const HistoryCard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    hdlGetOrders();
  }, []);

  const hdlGetOrders = () => {
    setLoading(true);
    getOrders("token")
      .then((res) => {
        setOrders(res.data.orders);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Not Process":
        return "bg-gray-100 text-gray-700 border-gray-300";
      case "Processing":
        return "bg-blue-50 text-blue-700 border-blue-300";
      case "Completed":
        return "bg-green-50 text-green-700 border-green-300";
      case "Cancelled":
        return "bg-red-50 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Processing":
        return <Clock className="w-4 h-4" />;
      case "Completed":
        return <Package className="w-4 h-4" />;
      default:
        return <ShoppingBag className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-[#133761] to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
          <Receipt className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">ประวัติการสั่งซื้อ</h1>
          <p className="text-gray-500 text-sm">รายการคำสั่งซื้อทั้งหมดของคุณ</p>
        </div>
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">ยังไม่มีประวัติการสั่งซื้อ</h3>
          <p className="text-gray-400">เริ่มช้อปปิ้งเพื่อดูประวัติการสั่งซื้อของคุณ</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              {/* Order Header */}
              <div className="bg-gradient-to-r from-[#133761] to-blue-600 p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-3 text-white">
                    <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm opacity-90 font-medium">วันที่สั่งซื้อ</p>
                      <p className="font-bold text-lg">{dateFormat(item.updatedAt)}</p>
                    </div>
                  </div>
                  <div>
                    <span className={`inline-flex items-center gap-2 ${getStatusColor(item.orderStatus)} px-4 py-2 rounded-full font-semibold border-2 shadow-sm`}>
                      {getStatusIcon(item.orderStatus)}
                      {item.orderStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-4 px-4 text-gray-700 font-semibold">สินค้า</th>
                        <th className="text-center py-4 px-4 text-gray-700 font-semibold">ราคา</th>
                        <th className="text-center py-4 px-4 text-gray-700 font-semibold">จำนวน</th>
                        <th className="text-right py-4 px-4 text-gray-700 font-semibold">รวม</th>
                      </tr>
                    </thead>
                    <tbody>
                      {item.products?.map((product, idx) => (
                        <tr 
                          key={idx} 
                          className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-[#133761] to-blue-600 rounded-lg flex items-center justify-center">
                                <ShoppingBag className="w-6 h-6 text-white" />
                              </div>
                              <span className="font-medium text-gray-800">{product.product.title}</span>
                            </div>
                          </td>
                          <td className="text-center py-4 px-4 text-gray-600">
                            {numberFormat(product.product.price)}
                          </td>
                          <td className="text-center py-4 px-4">
                            <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-semibold">
                              {product.count}
                            </span>
                          </td>
                          <td className="text-right py-4 px-4 font-semibold text-gray-800">
                            {numberFormat(product.count * product.product.price)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Total */}
                <div className="mt-6 pt-6 border-t-2 border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="text-left">
                      <p className="text-gray-500 text-sm mb-1">ยอดรวมทั้งหมด</p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                        {numberFormat(item.cartTotal)}
                      </p>
                    </div>
                    <div className="w-16 h-16 bg-gradient-to-br from-[#133761] to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <Receipt className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryCard;