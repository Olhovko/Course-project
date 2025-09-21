import Slider from "react-slick";
import { NextArrowRooms, PrevArrowRooms } from "../../CustomArrowRooms";
import { GardenData } from "./GardenData";
import { useState } from "react";
import ReactDOM from "react-dom";
import { GardenComponent, GardenComponentSelected } from "./GardenComponent";

export const GardenSection = () => {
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

    const [selectedGarden, setSelectedGarden] = useState<number | null>(null);

    const handleClickOpen = (id: number) => {
        setSelectedGarden(id);
    };

    const handleClose = () => {
        setSelectedGarden(null);
    };

    return (
        <div id="garden-section" className="flex flex-col justify-center items-center mb-[154px]">
            <div className="w-full  flex justify-center">
                <div className="slider-container w-[1280px] relative mx-auto ">
                    <Slider {...settings}>
                        {GardenData.map((garden) => (
                            <div
                                key={garden.id}
                                className="px-4"
                                onClick={() => handleClickOpen(garden.id)}
                            >
                                <GardenComponent
                                    id={garden.id}
                                    image={garden.image}
                                />
                            </div>
                        ))}
                    </Slider>
                    {selectedGarden &&
                        ReactDOM.createPortal(
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                                <div className="relative">
                                    <button
                                        onClick={handleClose}
                                        className="absolute top-1 right-4 text-4xl font-bold z-10 cursor-pointer hover:scale-110 transition-transform"
                                    >
                                        ×
                                    </button>
                                    <GardenComponentSelected
                                        id={selectedGarden}
                                        image={
                                            GardenData.find(
                                                (x) => x.id === selectedGarden
                                            )?.image || ""
                                        }
                                    />
                                </div>
                            </div>,
                            document.body
                        )}
                    <div className="absolute top-30 -left-2 w-full h-full -z-10  border-2 rounded-md shadow-[4px_4px_1px_black] bg-white px-[40px] py-[178px]">
                        <h4 className="text-[34px] font-extrabold mb-[30px]">
                            Garden and Nature Area
                        </h4>
                        <p className="text-[20px] font-medium">
                            Our garden and nature area offer an opportunity for
                            children to connect with nature and learn about
                            plants and the environment.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
