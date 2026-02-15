'use client'
import img1 from'../../../public/images/slider-image-1.jpeg'
import img2 from'../../../public/images/slider-image-2.jpeg'
import img3 from'../../../public/images/grocery-banner-2.jpeg'
import img5 from'../../../public/images/blog-img-2.jpeg'
import img6 from'../../../public/images/slider-2.jpeg'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import { Autoplay } from 'swiper/modules';

export default function Mainswiper() {
  return (
    <div className=' flex  w-full md:w-[80%] mx-auto my-5'>
      <div className='w-2/3'>
  <Swiper

    modules={[Autoplay]}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
      }}
      spaceBetween={0}
      slidesPerView={1}
     
    >
      <SwiperSlide><Image loading="eager" src={img1} alt="img1"  className=' h-[400] '/></SwiperSlide>
      <SwiperSlide><Image loading="eager" src={img5} alt="img2"  className=' h-[400] '/></SwiperSlide>
      <SwiperSlide><Image loading="eager" src={img6} alt="img3"  className=' h-[400] '/></SwiperSlide>
   
      
    </Swiper>    
      </div>
      <div className=' w-1/3'>
<Image loading="eager" src={img2} alt="img2" className='h-[200]' />
<Image loading="eager" src={img3} alt="img3" className='h-[200]' />
      </div>
    </div>
  )
}

