import React, { useEffect, useState } from "react";
import { listProductBy } from "../../api/product";
import ProductCard from "../card/ProductCard";
import SwiperShowProduct from "../../utils/SwiperShowProduct";
import { SwiperSlide } from "swiper/react";
import { Loader2 } from "lucide-react";

const NewProduct = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    listProductBy("updatedAt", "desc", 12)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="animate-spin text-[#133761]" size={48} />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">ไม่พบสินค้าใหม่</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <SwiperShowProduct>
        {data?.map((item, index) => (
          <SwiperSlide key={item.id || index}>
            <ProductCard item={item} />
          </SwiperSlide>
        ))}
      </SwiperShowProduct>
    </div>
  );
};

export default NewProduct;