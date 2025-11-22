import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { listContent } from "../../api/content";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Autoplay, Navigation } from "swiper/modules";

const ContentCarousel = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    hdlGetImage();
  }, []);

  const hdlGetImage = async () => {
    try {
      const res = await listContent();
      setData(res.data);
    } catch (error) {
      console.log("Error fetching content:", error);
    }
  };

  if (data.length === 0) {
    return (
      <div className="h-96 bg-gray-200 rounded-md mb-4 flex items-center justify-center">
        <p className="text-gray-500">ไม่มีรูปภาพ</p>
      </div>
    );
  }

  return (
    <div>
      <Swiper
        pagination={true}
        modules={[Pagination, Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        className="mySwiper h-96 rounded-md mb-4"
      >
        {data?.map((item, i) => (
          <SwiperSlide key={i}>
            <img
              src={item.secure_url}
              alt={`Content ${i}`}
              className="w-full h-full object-cover object-center"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        slidesPerView={5}
        spaceBetween={10}
        pagination={true}
        navigation={true}
        modules={[Pagination, Autoplay, Navigation]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        className="mySwiper rounded-md"
      >
        {data?.map((item, i) => (
          <SwiperSlide key={i}>
            <img
              className="rounded-md w-full h-full object-cover"
              src={item.secure_url}
              alt={`Content ${i}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ContentCarousel;
