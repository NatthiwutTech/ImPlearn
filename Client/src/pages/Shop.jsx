import React, { useEffect } from "react";
import ProductCard from "../components/card/ProductCard";
import useEcomStore from "../store/ecom-store";
import SearchCard from "../components/card/SearchCard";
import CartCard from "../components/card/CartCard";

const Shop = () => {
  const getProduct = useEcomStore((state) => state.getProduct);
  const products = useEcomStore((state) => state.products);

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
        {/* SearchBar */}
        <aside className="md:col-span-1">
          <div className="sticky top-6">
            <SearchCard />
          </div>
        </aside>

        {/* Product list */}
        <section className="md:col-span-2">
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-500 rounded-full"></div>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-blue-600 bg-clip-text text-transparent">
                สินค้าทั้งหมด
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((item, index) => (
                <div className="products-grid-item" key={index}>
                  <ProductCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cart */}
        <aside className="md:col-span-1">
          <div className="sticky top-6">
            <CartCard />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Shop;