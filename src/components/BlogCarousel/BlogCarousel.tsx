import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

interface Blog {
  id: number;
  date: string;
  category: string;
  title: string;
  image: string;
  link: string;
}

const blogs: Blog[] = [
  {
    id: 1,
    date: "July 10, 2022",
    category: "Fruit Shop",
    title: "Powering Up my Fruit Shop with Saraku Billing Software!",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=800",
    link: "#"
  },
  {
    id: 2,
    date: "Mar 11, 2023",
    category: "Cake Shop",
    title: "Transform Your Cake Shop with Saraku Billing Software!",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
    link: "#"
  },
  {
    id: 3,
    date: "Apr 02, 2023",
    category: "Street Vendor",
    title: "Elevate Your Street Vendor with Saraku Billing App!",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
    link: "#"
  },
  {
    id: 4,
    date: "July 20, 2023",
    category: "Retail Store",
    title: "Upgrade Your Retail Store Services with Saraku Billing App!",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
    link: "#"
  },
   {
    id: 5,
    date: "July 20, 2023",
    category: "Retail Store",
    title: "Upgrade Your Retail Store Services with Saraku Billing App!",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
    link: "#"
  },
  {
    id: 6,
    date: "July 20, 2023",
    category: "Retail Store",
    title: "Upgrade Your Retail Store Services with Saraku Billing App!",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
    link: "#"
  }
];

const BlogCarousel: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Blog Posts</h2>
        <p className="text-gray-600 mb-8">
          Stay updated with our newest articles and insights.
        </p>

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 }
          }}
          className="pb-10"
        >
          {blogs.map((blog) => (
            <SwiperSlide key={blog.id}>
              <div className="text-left mb-10  bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition-all">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <p className="text-pink-600 text-sm font-medium mb-1">
                    {blog.date} • {blog.category}
                  </p>
                  <h3 className="text-gray-800 font-semibold text-lg mb-3 line-clamp-2">
                    {blog.title}
                  </h3>
                  <a
                    href={blog.link}
                    className="text-pink-600 font-semibold text-sm hover:underline"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BlogCarousel;
