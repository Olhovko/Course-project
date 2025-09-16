import type { AwardItemType } from "../../../types/awardItemType";

export const AwardPost = ({ image, text, title }: AwardItemType) => {
    return (
        <div className="relative w-[406px] h-[322px] flex flex-col justify-center items-center border-2 rounded-lg bg-white shadow-[4px_4px_1px_black] px-[40px] py-[40px] mt-[108px] mb-[40px]">
            <div className="absolute left-8 -top-8 z-20 border-2 rounded-md p-[16px] bg-[#FFDECC]">
                <img
                    src={image}
                    alt={title}
                    className="w-[20px] h-[20px] object-cover"
                />
            </div>
            <h4 className="font-bold text-[24px] text-black mb-[16px]">
                {title}
            </h4>
            <p className="text-[#4C4C4D] text-[16px] font-medium">"{text}"</p>
        </div>
    );
};
