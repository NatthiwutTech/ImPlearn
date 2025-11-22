import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/ecom-store";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { numberFormat } from "../../utils/number";
import { Search, Filter, Tag, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

const SearchCard = () => {
  const getProduct = useEcomStore((state) => state.getProduct);
  const products = useEcomStore((state) => state.products);
  const actionSearchFilters = useEcomStore(
    (state) => state.actionSearchFilters
  );

  const getCategory = useEcomStore((state) => state.getCategory);
  const categories = useEcomStore((state) => state.categories);

  const [text, setText] = useState("");
  const [categorySelected, setCategorySelected] = useState([]);
  const [price, setPrice] = useState([1000, 30000]);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    getCategory();
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (text) {
        actionSearchFilters({ query: text });
      } else {
        getProduct();
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [text]);

  const handleCheck = (e) => {
    const inCheck = e.target.value;
    const inState = [...categorySelected];
    const findCheck = inState.indexOf(inCheck);

    if (findCheck === -1) {
      inState.push(inCheck);
    } else {
      inState.splice(findCheck, 1);
    }
    setCategorySelected(inState);

    if (inState.length > 0) {
      actionSearchFilters({ category: inState });
    } else {
      getProduct();
    }
  };

  useEffect(() => {
    actionSearchFilters({ price });
  }, [ok]);

  const handlePrice = (value) => {
    setPrice(value);
    setTimeout(() => {
      setOk(!ok);
    }, 300);
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-6">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
            <Filter className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold text-white">ค้นหาสินค้า</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search by Text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              onChange={(e) => setText(e.target.value)}
              type="text"
              placeholder="ค้นหาสินค้า...."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors bg-white shadow-sm"
            />
          </div>
        </motion.div>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

        {/* Search by Category */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-2 rounded-lg">
              <Tag className="text-white" size={18} />
            </div>
            <h2 className="text-lg font-bold text-gray-800">หมวดหมู่สินค้า</h2>
          </div>
          
          <div className="space-y-3">
            {categories.map((item, index) => (
              <motion.label
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 cursor-pointer transition-all group"
              >
                <input
                  onChange={handleCheck}
                  value={item.id}
                  type="checkbox"
                  className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-gray-700 font-medium group-hover:text-[#133761] transition-colors">
                  {item.name}
                </span>
              </motion.label>
            ))}
          </div>
        </motion.div>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

        {/* Search by Price */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-2 rounded-lg">
              <DollarSign className="text-white" size={18} />
            </div>
            <h2 className="text-lg font-bold text-gray-800">ช่วงราคา</h2>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl">
            <div className="flex justify-between mb-6">
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">ต่ำสุด</p>
                <span className="font-bold text-[#133761]">{numberFormat(price[0])}</span>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">สูงสุด</p>
                <span className="font-bold text-blue-600">{numberFormat(price[1])}</span>
              </div>
            </div>

            <Slider
              onChange={handlePrice}
              range
              min={0}
              max={100000}
              defaultValue={[1000, 30000]}
              trackStyle={[{ background: 'linear-gradient(to right, #133761, #2563eb)' }]}
              handleStyle={[
                { 
                  borderColor: '#133761',
                  backgroundColor: '#133761',
                  boxShadow: '0 0 10px rgba(19, 55, 97, 0.5)'
                },
                { 
                  borderColor: '#2563eb',
                  backgroundColor: '#2563eb',
                  boxShadow: '0 0 10px rgba(37, 99, 235, 0.5)'
                }
              ]}
              railStyle={{ backgroundColor: '#e5e7eb' }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SearchCard;