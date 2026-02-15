'use client'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';
import { Categories } from '@/types/Categoriestype';
import Link from 'next/link';

export default  function Categoriesswiper({categorey}:{categorey:Categories[]}) {
console.log(categorey)
  return (
    <div className=' flex w-full  md:w-[80%] mx-auto my-8'>
      <div className='w-full text-center'>
  <Swiper

    modules={[Autoplay]}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      spaceBetween={0}
      slidesPerView={5}
      breakpoints={{
    0: {
      slidesPerView: 1,
    },
    480: {
      slidesPerView: 3,
    },
    768: {
      slidesPerView: 5,
    },
    1024: {
      slidesPerView: 7,
    },
  }}
    >
{categorey?.map((cate:Categories)=>{return<>
<SwiperSlide  key={cate._id}>
   <div  className='w-full' >
    <Link  href={`/categories/${cate._id}`}>
    <Image loading="eager" alt={cate.name} height={200} width={200}  src={cate.image}  className='w-full h-[150]'/> 
    <p>{cate.name}</p>
</Link>
    </div>
   </SwiperSlide>



</>

})}      
   
      
    </Swiper>   
      </div>

    </div>
  )
}

