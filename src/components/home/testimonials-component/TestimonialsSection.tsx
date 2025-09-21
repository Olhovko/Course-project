import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { NextArrow, PrevArrow } from "./CustomArrow";
import { testimonialsData } from "./TestimonialsData";
import { TestimonialsPosts } from "./TestimonialsPost";

export const TestimonialsSection = () => {
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        arrows: true,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        centerMode: true,
        centerPadding: "0px",
    };

    return (
        <div id="testimonials-section" className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="mb-[14px] text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md bg-white">
                    Their Happy Words
                </p>
                <h2 className="font-bold text-[48px] mb-[14px]">
                    Our Testimonials
                </h2>
                <span className="w-[876px] font-medium text-[16px] text-center">
                    Our testimonials are heartfelt reflections of the nurturing
                    environment we provide, where children flourish both
                    academically and emotionally.
                </span>
            </div>
            <div className="w-full flex justify-center">
                <div className="slider-container w-[1276px] relative mx-auto">
                    <Slider {...settings}>
                        {testimonialsData.map((testimonial) => (
                            <div key={testimonial.id} className="px-4">
                                <TestimonialsPosts
                                    id={testimonial.id}
                                    name={testimonial.name}
                                    image={testimonial.image}
                                    stars={testimonial.stars}
                                    text={testimonial.text}
                                />
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
};
