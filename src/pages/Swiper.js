import { Swiper, SwiperSlide  } from 'swiper/react';
import image2 from "../images/image-2.jpg"
import "../styles/mySwiper.css"
// Import Swiper styles
import 'swiper/css';
import "swiper/css/autoplay"
import "swiper/css/bundle"
import { Autoplay } from 'swiper/modules';
// import SwiperCore from 'swiper';

export default () => {
    //   SwiperCore.use([Autoplay])
  return (
    <Swiper
        // modules={[Autoplay]}
        //  modules={[Autoplay]}
        // Autoplay
      spaceBetween={30}
        centeredSlides={true}
    //    autoplay={{
    //       delay: 2500,
    //       disableOnInteraction: false,
    //     }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
      
        className="mySwiper"
    >
      <SwiperSlide>
        <div className='swiper-my-div'>   
             <img src={image2}  className='swiper-image' alt='swiper-images' /></div>
     
      </SwiperSlide>
      <SwiperSlide>
        <img src={image2} />
      </SwiperSlide>
      <SwiperSlide>
        <img src={image2} />
      </SwiperSlide>
      
      <SwiperSlide>
        <img src={image2} />
      </SwiperSlide>
      
      
   
    </Swiper>
  );
};