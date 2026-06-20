import style from './MainSlider.module.css'
import img1 from '../../assets/img-1.jpg'
import img2 from '../../assets/img-2.webp';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
export default function MainSlider() {
    return (
      <>
        <div className="flex mt-[-100px] xl:mt-[-25px]">
          <div className="w-full md:w-3/4">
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
              slidesPerView={1}
              slidesPerGroup={1}
            >
              <SwiperSlide>
                <img
                  src={img1}
                  className="w-full h-screen object-cover"
                  alt="Imgage 1"
                />
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src={img2}
                  className="w-full h-screen object-cover"
                  alt="Imgage 2"
                />
              </SwiperSlide>
            </Swiper>
          </div>
          <div className="hidden md:block md:w-1/4">
            <img
              src={img1}
              className="w-full h-[50vh] object-cover"
              alt="Imgage 1"
            />
            <img
              src={img2}
              className="w-full h-[50vh] object-cover"
              alt="Imgage 2"
            />
          </div>
        </div>
      </>
    );
}

