import Slider from "react-slick";
import { NextArrowRooms, PrevArrowRooms } from "../../CustomArrowRooms";
import { ClassroomsData } from "./ClassroomsData";
import {
    ClassroomComponent,
    ClassroomComponentSelected,
} from "./ClassroomsComponent";
import { useState } from "react";
import ReactDOM from "react-dom";

export const ClassroomsSection = () => {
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

    const [selectedClassroom, setSelectedClassroom] = useState<number | null>(
        null
    );

    const handleClickOpen = (id: number) => {
        setSelectedClassroom(id);
    };

    const handleClose = () => {
        setSelectedClassroom(null);
    };

    return (
        <div id="classroom-section" className="flex flex-col justify-center items-center mb-[154px]">
            <div className="w-full  flex justify-center">
                <div className="slider-container w-[1280px] relative mx-auto ">
                    <Slider {...settings}>
                        {ClassroomsData.map((classroom) => (
                            <div
                                key={classroom.id}
                                className="px-4"
                                onClick={() => handleClickOpen(classroom.id)}
                            >
                                <ClassroomComponent
                                    id={classroom.id}
                                    image={classroom.image}
                                />
                            </div>
                        ))}
                    </Slider>
                    {selectedClassroom &&
                        ReactDOM.createPortal(
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                                <div className="relative">
                                    <button
                                        onClick={handleClose}
                                        className="absolute top-1 right-4 text-4xl font-bold z-10 cursor-pointer hover:scale-110 transition-transform"
                                    >
                                        ×
                                    </button>
                                    <ClassroomComponentSelected
                                        id={selectedClassroom}
                                        image={
                                            ClassroomsData.find(
                                                (x) =>
                                                    x.id === selectedClassroom
                                            )?.image || ""
                                        }
                                    />
                                </div>
                            </div>,
                            document.body
                        )}
                    <div className="absolute top-30 -left-2 w-full h-full -z-10  border-2 rounded-md shadow-[4px_4px_1px_black] bg-white px-[40px] py-[178px]">
                        <h4 className="text-[34px] font-extrabold mb-[30px]">
                            Classrooms
                        </h4>
                        <p className="text-[20px] font-medium">
                            Our well-equipped classrooms are designed to provide
                            a nurturing and stimulating learning environment.
                            Each classroom is thoughtfully arranged to inspire
                            creativity, curiosity, and engagement.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
