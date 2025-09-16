import Slider from "react-slick";
import { NextArrowRooms, PrevArrowRooms } from "../../CustomArrowRooms";
import { ScienceData } from "./ScienceData";
import { useState } from "react";
import ReactDOM from "react-dom";
import { ScienceComponent, ScienceComponentSelected } from "./ScienceComponent";

export const ScienceSection = () => {
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        arrows: true,
        nextArrow: <NextArrowRooms />,
        prevArrow: <PrevArrowRooms />,
        centerMode: true,
        centerPadding: "0px",
    };

    const [selectedScience, setSelectedScience] = useState<number | null>(null);

    const handleClickOpen = (id: number) => {
        setSelectedScience(id);
    };

    const handleClose = () => {
        setSelectedScience(null);
    };

    return (
        <div id="science-section" className="flex flex-col justify-center items-center mb-[154px]">
            <div className="w-full  flex justify-center">
                <div className="slider-container w-[1280px] relative mx-auto ">
                    <Slider {...settings}>
                        {ScienceData.map((science) => (
                            <div
                                key={science.id}
                                className="px-4"
                                onClick={() => handleClickOpen(science.id)}
                            >
                                <ScienceComponent
                                    id={science.id}
                                    image={science.image}
                                />
                            </div>
                        ))}
                    </Slider>
                    {selectedScience &&
                        ReactDOM.createPortal(
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                                <div className="relative">
                                    <button
                                        onClick={handleClose}
                                        className="absolute top-1 right-4 text-4xl font-bold z-10 cursor-pointer hover:scale-110 transition-transform"
                                    >
                                        ×
                                    </button>
                                    <ScienceComponentSelected
                                        id={selectedScience}
                                        image={
                                            ScienceData.find(
                                                (x) => x.id === selectedScience
                                            )?.image || ""
                                        }
                                    />
                                </div>
                            </div>,
                            document.body
                        )}
                    <div className="absolute top-30 -left-2 w-full h-full -z-10  border-2 rounded-md shadow-[4px_4px_1px_black] bg-white px-[40px] py-[178px]">
                        <h4 className="text-[34px] font-extrabold mb-[30px]">
                            Science Lab
                        </h4>
                        <p className="text-[20px] font-medium">
                            Our hands-on science lab allows students to conduct
                            experiments and explore scientific concepts in a fun
                            and interactive way.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
