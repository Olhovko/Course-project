import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export const NextArrowRooms = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <div
            className={`${className} custom-arrow next-arrow`}
            style={{
                ...style,
                position: "absolute",
                bottom: "-80px",
                right: "70px",
                top: "auto",
                transform: "none",
            }}
            onClick={onClick}
            aria-label="Next slide"
        >
            <button
                className="p-[12px] bg-white border border-black rounded-md
                    flex items-center justify-center
                    hover:scale-110 hover:bg-gray-100
                    transition-all duration-300
                    shadow-lg z-10 cursor-pointer ml-2"
            >
                <FaArrowRight className="w-4 h-4 text-black" />
            </button>
        </div>
    );
};

export const PrevArrowRooms = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <div
            className={`${className} custom-arrow prev-arrow`}
            style={{
                ...style,
                position: "absolute",
                bottom: "-80px",
                right: "120px",
                top: "auto",
                left: "auto",
                transform: "none",
            }}
            onClick={onClick}
            aria-label="Previous slide"
        >
            <button
                className="p-[12px] bg-white border border-black rounded-md
                    flex items-center justify-center
                    hover:scale-110 hover:bg-gray-100
                    transition-all duration-300
                    shadow-lg z-10 cursor-pointer"
            >
                <FaArrowLeft className="w-4 h-4 text-black" />
            </button>
        </div>
    );
};
