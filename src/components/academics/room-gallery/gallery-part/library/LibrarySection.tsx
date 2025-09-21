import Slider from "react-slick";
import { NextArrowRooms, PrevArrowRooms } from "../../CustomArrowRooms";
import { LibraryData } from "./LibraryData";
import { useState } from "react";
import ReactDOM from "react-dom";
import { LibraryComponent, LibraryComponentSelected } from "./LibraryComponent";

export const LibrarySection = () => {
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

    const [selectedLibrary, setSelectedLibrary] = useState<number | null>(null);

    const handleClickOpen = (id: number) => {
        setSelectedLibrary(id);
    };

    const handleClose = () => {
        setSelectedLibrary(null);
    };

    return (
        <div id="library-section" className="flex flex-col justify-center items-center mb-[154px]">
            <div className="w-full  flex justify-center">
                <div className="slider-container w-[1280px] relative mx-auto ">
                    <Slider {...settings}>
                        {LibraryData.map((Library) => (
                            <div
                                key={Library.id}
                                className="px-4"
                                onClick={() => handleClickOpen(Library.id)}
                            >
                                <LibraryComponent
                                    id={Library.id}
                                    image={Library.image}
                                />
                            </div>
                        ))}
                    </Slider>
                    {selectedLibrary &&
                        ReactDOM.createPortal(
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                                <div className="relative">
                                    <button
                                        onClick={handleClose}
                                        className="absolute top-1 right-4 text-4xl font-bold z-10 cursor-pointer hover:scale-110 transition-transform"
                                    >
                                        ×
                                    </button>
                                    <LibraryComponentSelected
                                        id={selectedLibrary}
                                        image={
                                            LibraryData.find(
                                                (x) => x.id === selectedLibrary
                                            )?.image || ""
                                        }
                                    />
                                </div>
                            </div>,
                            document.body
                        )}
                    <div className="absolute top-30 -left-2 w-full h-full -z-10  border-2 rounded-md shadow-[4px_4px_1px_black] bg-white px-[40px] py-[178px]">
                        <h4 className="text-[34px] font-extrabold mb-[30px]">
                            Library
                        </h4>
                        <p className="text-[20px] font-medium">
                            Our expansive library is a treasure trove of books,
                            fostering a love for reading and supporting
                            students' literacy development.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
