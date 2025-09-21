import Slider from "react-slick";
import { NextArrowRooms, PrevArrowRooms } from "../../CustomArrowRooms";
import { ComputerData } from "./ComputerData";
import { useState } from "react";
import ReactDOM from "react-dom";
import {
    ComputerComponent,
    ComputerComponentSelected,
} from "./ComputerComponent";

export const ComputerSection = () => {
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

    const [selectedComputer, setSelectedComputer] = useState<number | null>(
        null
    );

    const handleClickOpen = (id: number) => {
        setSelectedComputer(id);
    };

    const handleClose = () => {
        setSelectedComputer(null);
    };

    return (
        <div id="computer-section" className="flex flex-col justify-center items-center mb-[154px]">
            <div className="w-full  flex justify-center">
                <div className="slider-container w-[1280px] relative mx-auto ">
                    <Slider {...settings}>
                        {ComputerData.map((computer) => (
                            <div
                                key={computer.id}
                                className="px-4"
                                onClick={() => handleClickOpen(computer.id)}
                            >
                                <ComputerComponent
                                    id={computer.id}
                                    image={computer.image}
                                />
                            </div>
                        ))}
                    </Slider>
                    {selectedComputer &&
                        ReactDOM.createPortal(
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                                <div className="relative">
                                    <button
                                        onClick={handleClose}
                                        className="absolute top-1 right-4 text-4xl font-bold z-10 cursor-pointer hover:scale-110 transition-transform"
                                    >
                                        ×
                                    </button>
                                    <ComputerComponentSelected
                                        id={selectedComputer}
                                        image={
                                            ComputerData.find(
                                                (x) => x.id === selectedComputer
                                            )?.image || ""
                                        }
                                    />
                                </div>
                            </div>,
                            document.body
                        )}
                    <div className="absolute top-30 -left-2 w-full h-full -z-10  border-2 rounded-md shadow-[4px_4px_1px_black] bg-white px-[40px] py-[178px]">
                        <h4 className="text-[34px] font-extrabold mb-[30px]">
                            Computer Lab
                        </h4>
                        <p className="text-[20px] font-medium">
                            Equipped with age-appropriate technology, the
                            computer lab enhances students' digital literacy and
                            computational skills
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
