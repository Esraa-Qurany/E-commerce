import axios from "axios";
import { baseUrl } from "../../constant/conastant";
import { useEffect, useState } from "react";
import bg2 from "../../assets/bg4.jpeg";
import Products from "../products/Products";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";

export default function Home() {
  document.title = "Home";

  const [allCategories, setAllCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getAllCategories() {
    try {
      const { data } = await axios.get(`${baseUrl}/api/v1/categories`);

      setAllCategories(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAllCategories();
  }, []);

  return (
    <div>
      {/* Background Image */}
      <div className="pt-24">
        <img
          src={bg2}
          alt="Home banner"
          className="m-auto rounded-3xl object-contain w-4/5"
        />
      </div>

      <div className="container mx-auto px-4">
        {/* Categories */}
        <div className="pt-20 flex items-start px-5 md:px-0">
          <div className="h-8 w-1.5 bg-gradient-to-b mr-2 from-violet-300 to-violet-800 rounded-full"></div>

          <h2 className="text-3xl mb-10">Shop By Category</h2>
        </div>

        <div className="bg-violet-50 mx-5 md:mx-0 rounded-2xl overflow-hidden p-3">
          {loading ? (
            <p className="text-center text-xl py-5">Loading categories...</p>
          ) : allCategories.length > 0 ? (
            <Swiper
              slidesPerView={2}
              spaceBetween={10}
              pagination={{ clickable: true }}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              loop={allCategories.length > 6}
              breakpoints={{
                640: {
                  slidesPerView: 3,
                },
                768: {
                  slidesPerView: 4,
                },
                1024: {
                  slidesPerView: 6,
                },
              }}
              modules={[Autoplay, Pagination]}
              className="mySwiper h-48"
            >
              {allCategories.map((category) => (
                <SwiperSlide key={category._id}>
                  <div className="flex flex-col items-center py-5 group cursor-pointer">
                    <div className="w-24 h-24 rounded-full overflow-hidden ">
                      <img
                        src={category?.image}
                        alt={category?.name}
                        className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-all duration-500"
                      />
                    </div>
                    <h3 className="text-md font-semibold pt-3 text-center group-hover:text-violet-600">
                      {category?.name}
                    </h3>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <p className="text-center text-xl py-5">No categories found.</p>
          )}
        </div>

        {/* Products */}
        <Products />
      </div>
    </div>
  );
}
