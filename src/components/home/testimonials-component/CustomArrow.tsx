import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export const NextArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <div
            className={`${className} custom-arrow next-arrow w-max p-3 h-full !right-[-60px]`}
            style={{
                ...style,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
            onClick={onClick}
            aria-label="Next slide"
        >
            <button
                className="p-[12px] bg-white border-2 border-black rounded-md
                    flex items-center justify-center
                     hover:scale-110
                    transition-all duration-300
                    shadow-lg z-10 cursor-pointer"
            >
                <FaArrowRight className="w-4 h-4 text-black" />
            </button>
        </div>
    );
};

export const PrevArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
        <div
            className={`${className} custom-arrow prev-arrow w-max p-3 h-full !left-[-100px]`}
            style={{
                ...style,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
            onClick={onClick}
            aria-label="Previous slide"
        >
            <button
                className="p-[12px] bg-white border-2 border-black rounded-md
                    flex items-center justify-center
                     hover:scale-110
                    transition-all duration-300
                    shadow-lg z-10 cursor-pointer"
            >
                <FaArrowLeft className="w-4 h-4 text-black" />
            </button>
        </div>
    );
};
