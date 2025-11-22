import React from "react";
import { ShoppingCart } from "lucide-react";
import useEcomStore from "../../store/ecom-store";
import { Link, useNavigate } from "react-router-dom";
import { createUserCart } from "../../api/user";
import { toast } from "react-toastify";
import { numberFormat } from "../../utils/number";

const ListCart = () => {
  const cart = useEcomStore((state) => state.carts);
  const user = useEcomStore((s) => s.user);
  const token = useEcomStore((s) => s.token);
  const getTotalPrice = useEcomStore((state) => state.getTotalPrice);
  const actionRemoveProduct = useEcomStore(
    (state) => state.actionRemoveProduct
  );
  const actionUpdateQuantity = useEcomStore(
    (state) => state.actionUpdateQuantity
  );

  const navigate = useNavigate();

  const handleSaveCart = async () => {
    await createUserCart(token, { cart })
      .then((res) => {
        console.log(res);
        toast.success("บันทึกใส่ตะกร้าเรียบร้อยแล้วจ้า", {
          position: "top-center",
        });
        navigate("/checkout");
      })
      .catch((err) => {
        console.log("err", err);
        toast.warning(err.response.data.message);
      });
  };

  return (
    <div className="container mx-auto px-4 py-6 bg-gray-100 min-h-screen">
      {/* Header Bar + Cart Items + Summary */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-xl shadow-2xl p-8 mb-6">
        {/* Header Title */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-white">
            <div className="bg-white p-3 rounded-full text-black">
              <ShoppingCart size={28} />
            </div>
            <div>
              <p className="text-xs opacity-90 font-medium">รายการสินค้า</p>
              <p className="text-3xl font-bold">{cart.length} รายการ</p>
            </div>
          </div>
        </div>

        {/* Cart Items & Summary */}
        {cart.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 mt-8">
            <div className="text-center">
              <ShoppingCart size={56} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 text-xl mb-6 font-medium">
                ไม่มีสินค้าในตะกร้า
              </p>
              <Link to="/shop">
                <button className="bg-[#133761] hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                  ไปเลือกซื้อสินค้า
                </button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            {/* Products List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow"
                >
                  <div className="flex gap-5">
                    {/* Image */}
                    <div className="flex-shrink-0">
                      {item.images && item.images.length > 0 ? (
                        <img
                          className="w-28 h-28 rounded-lg object-cover shadow-md"
                          src={item.images[0].url}
                          alt={item.title}
                        />
                      ) : (
                        <div className="w-28 h-28 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 shadow-md">
                          No Image
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-grow">
                      <h3 className="font-semibold text-lg mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-base mb-3 font-medium">
                        {numberFormat(item.price)} ฿ x {item.count}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            actionUpdateQuantity(
                              item.id,
                              Math.max(1, item.count - 1)
                            )
                          }
                          className="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-sm font-bold"
                        >
                          −
                        </button>
                        <span className="px-3 font-semibold">{item.count}</span>
                        <button
                          onClick={() =>
                            actionUpdateQuantity(item.id, item.count + 1)
                          }
                          className="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-sm font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Price and Delete */}
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => actionRemoveProduct(item.id)}
                        className="text-red-500 hover:text-red-700 font-semibold text-sm"
                      >
                        ลบ
                      </button>
                      <p className="text-xl font-bold text-blue-600">
                        {numberFormat(item.price * item.count)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-7">
                {/* Title + Total (ซ้าย–ขวา) */}
                <div className="flex justify-between mb-6">
                  <p className="text-2xl font-bold text-gray-900">ยอดรวม</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {numberFormat(getTotalPrice())}
                  </p>
                </div>

                {/* Subtotal */}
                <div className="mb-4 pb-4 border-b border-gray-300">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium text-sm">
                      รวมสุทธิ
                    </span>
                    <span className="font-semibold text-base">
                      {numberFormat(getTotalPrice())}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3">
                  {user ? (
                    <button
                      disabled={cart.length < 1}
                      onClick={handleSaveCart}
                      className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 w-full rounded-lg text-white py-3 shadow-lg font-semibold transition-colors text-base"
                    >
                      สั่งซื้อ
                    </button>
                  ) : (
                    <Link to="/login">
                      <button className="bg-blue-500 hover:bg-blue-600 w-full rounded-lg text-white py-3 shadow-lg font-semibold transition-colors text-base">
                        Login
                      </button>
                    </Link>
                  )}

                  <Link to="/shop">
                    <button className="bg-blue-200 hover:bg-blue-300 w-full rounded-lg text-blue-900 py-3 shadow-md font-semibold transition-colors text-base">
                      แก้ไขรายการ
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListCart;
