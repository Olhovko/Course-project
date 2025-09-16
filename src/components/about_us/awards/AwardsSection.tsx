import Slider from "react-slick";
import { AwardsData } from "./AwardsData";
import { AwardPost } from "./AwardsPost";
import { NextArrowAward, PrevArrowAward } from "./CustomArrowAward";

export const AwardsSection = () => {
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        arrows: true,
        nextArrow: <NextArrowAward />,
        prevArrow: <PrevArrowAward />,
        centerMode: true,
        centerPadding: "0px",
    };

    return (
        <div
            id="awards-section"
            className="flex flex-col justify-center items-center mb-[154px]"
        >
            <div className="flex flex-col justify-center items-center">
                <p className="mb-[14px] text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md bg-white">
                    Our Achievements
                </p>
                <h2 className="font-bold text-[48px] mb-[14px]">
                    Our Awards and Recognitions
                </h2>
                <span className="w-[980px] font-medium text-[16px] text-center">
                    Little Learners Academy takes pride in our commitment to
                    delivering high-quality education and outstanding student
                    experiences. We are honored to have received various awards
                    and recognitions for our dedication to early childhood
                    education. These accolades reflect our team's relentless
                    efforts in creating an exceptional learning environment for
                    our students.
                </span>
            </div>
            <div className="w-full flex justify-center">
                <div className="slider-container w-[1280px] relative mx-auto">
                    <Slider {...settings}>
                        {AwardsData.map((award) => (
                            <div key={award.id} className="px-4">
                                <AwardPost
                                    id={award.id}
                                    image={award.image}
                                    title={award.title}
                                    text={award.text}
                                />
                            </div>
                        ))}
                    </Slider>
                    <span className="block text-[18px] font-bold mt-[20px]">
                        8 More Awards
                    </span>
                </div>
            </div>
        </div>
    );
};
