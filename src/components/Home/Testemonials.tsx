import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules"; // Import Autoplay
import "swiper/css";
import "swiper/css/pagination";
import testimonials from "../../json/Testimonials.json";

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials">
      <div id="testimonial" className="testimonials paralax-mf bg-image">
        <div className="container">
          <h2 className="section-title">Testimonials</h2>
          <Swiper
            modules={[Pagination, Autoplay]} // Add Autoplay here
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }} // Autoplay config
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="testimonial-card">
                  <p>{testimonial.text}</p>
                  <img
                    src={testimonial.img}
                    alt={testimonial.name}
                    className="img-fluid"
                    loading="lazy"
                  />
                  <h3>{testimonial.name}</h3>
                  <h4>{testimonial.role}</h4>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
