import axios from "axios";
import style from "./BrandSlider.module.css";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
export default function BrandSlider() {
  const [brands, setBrands] = useState([]);
  const [error, setError] = useState(null);

  function getBrands() {

      axios
          .get(`https://ecommerce.routemisr.com/api/v1/brands`)
          .then(({ data }) => setBrands(data.data))
          .catch((error) => setError(error));
    }
    
    useEffect(() => {
        getBrands();
    }, [])

    return (
      <div className="my-30">
        <div className="mt-20">
          <h2 className="py-4 text-2xl font-semibold text-gray-800">
            The Brands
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
            {brands.map((category) => (
              <SwiperSlide key={category.id}>
                <div className="text-center">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full object-cover rounded-lg"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    );
}
