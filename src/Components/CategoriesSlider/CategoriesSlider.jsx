import axios from "axios";
import style from "./CategoriesSlider.module.css";
import { useEffect, useState } from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, Pagination, Autoplay} from 'swiper/modules'
export default function CategoriesSlider() {


    const [categories, setCategories] = useState([]);
    const [error, setError] = useState(null);
  function getCategories() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/categories`)
      .then((response) => setCategories(response.data.data))
      .catch((error) => setError(error));
  }

  useEffect(() => {
    getCategories();
  }, []);
  return (
    <div className="my-30">
      <div className="mb-10">
        <h2 className="py-4 text-2xl font-semibold text-gray-800">
          Shop Popular Categories
        </h2>
        <Swiper
          loop
          modules={[Navigation, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 1500,
            disableOnInteraction: false,
          }}
          speed={600}
          spaceBetween={20}
          breakpoints={{
            0: {
              slidesPerView: 2,
              slidesPerGroup: 1,
            },
            576: {
              slidesPerView: 3,
              slidesPerGroup: 1,
            },
            768: {
              slidesPerView: 4,
              slidesPerGroup: 2,
            },
            992: {
              slidesPerView: 6,
              slidesPerGroup: 2,
            },
            1200: {
              slidesPerView: 8,
              slidesPerGroup: 2,
            },
          }}
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <div className="text-center">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-[200px] object-cover rounded-lg"
                />
                <h3>{category.name}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
