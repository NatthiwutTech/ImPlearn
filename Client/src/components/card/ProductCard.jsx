import React from "react";
import { ShoppingCart, Sparkles } from "lucide-react";
import useEcomStore from "../../store/ecom-store";
import { numberFormat } from "../../utils/number";
import { motion } from "framer-motion";

const ProductCard = ({ item }) => {
  const actionAddtoCart = useEcomStore((state) => state.actionAddtoCart);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group"
    >
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 aspect-square">
          {item.images && item.images.length > 0 ? (
            <>
              <img
                src={item.images[0].url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
              <span className="text-gray-500 font-semibold">No Image</span>
            </div>
          )}
          
          {/* Badge */}
          <div className="absolute top-3 right-3 bg-gradient-to-r from-blue-700 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
            <Sparkles size={12} />
            <span>New</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-[#133761] transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-1">
            {item.description}
          </p>

          {/* Price and Cart Button */}
          <div className="flex justify-between items-center gap-3 pt-3 border-t border-gray-100">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 font-medium">ราคา</span>
              <span className="text-xl font-bold bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                {numberFormat(item.price)}
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => actionAddtoCart(item)}
              className="bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-500 hover:to-blue-500 rounded-xl p-3 text-white shadow-lg hover:shadow-xl transition-all duration-300 group/btn"
              title="Add to cart"
            >
              <ShoppingCart 
                size={20} 
                className="group-hover/btn:animate-bounce" 
              />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;