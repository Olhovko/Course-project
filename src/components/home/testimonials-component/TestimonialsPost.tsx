import type { TestimonialTypes } from "../../../types/testimonialsTypes";

export const TestimonialsPosts = ({
    image,
    name,
    stars,
    text,
}: TestimonialTypes) => {
    return (
        <div className="w-[340px] h-[374px] flex flex-col justify-center items-center border-2 rounded-lg bg-white shadow-[4px_4px_1px_black] p-[40px] mb-[5px]">
            <img
                src={image}
                alt={name}
                className="w-[66px] h-[66px] rounded-full mb-[10px] object-cover"
            />
            <p className="font-semibold text-[20px] text-black mb-[24px]">
                {name}
            </p>
            <img src={stars} alt="Stars rating" className="mb-[24px]" />
            <p className="text-black text-center text-[16px] font-semibold">
                "{text}"
            </p>
        </div>
    );
};
