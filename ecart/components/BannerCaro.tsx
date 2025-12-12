import HeadBanner from "./HeadBanner";
import { Swiper,SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function BannerCaro() {
  return (
    <div>
      <Swiper
        modules={[Autoplay,Pagination]}
        autoplay={{delay: 3000}}
        loop={true}
        pagination={{clickable:true}}
        spaceBetween={30}
        className="w-[90%] lg:w-[85%] overflow-visible z-0"
      >

      <SwiperSlide>
          <HeadBanner
            id="5"
            subtitle="Limited Time Offer 30% Off"
            title="Experience Pure Sound – Your Perfect Headphones Awaits!"
            button="Buy now"
            image="/headphones.png"
          />
        </SwiperSlide>


        <SwiperSlide>
          <HeadBanner
            id="9"
            subtitle="Exclusive Deal 40% Off"
            title="Power Meets Elegance – Apple MacBook Pro is Here for You!"
            button="Order Now"
            image="/macbook.png"
          />
        </SwiperSlide>

        <SwiperSlide>
          <HeadBanner
            id="3"
            subtitle="New Arrival 20% Off"
            title="Next-Gen Gaming Starts Here — Grab Your Console Today!"
            button="Shop Now"
            image="/ps5/main.png"
          />
        </SwiperSlide>
       </Swiper>
    </div>
  );
}

