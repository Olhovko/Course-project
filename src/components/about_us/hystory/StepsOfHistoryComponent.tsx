import type { HystoryItemType } from "../../../types/hystoryItemTypes";

export const StepsOfHistoryComponent = ({
    container,
    title,
    image,
    text,
    date,
}: HystoryItemType) => {
    return (
        <div className="flex justify-center items-center w-[1080px] mb-[80px] relative">
            <img
                src={container}
                alt={title}
                className="w-[84px] h-[20px] object-contain absolute top-[50] -left-[30px]"
            />
            <div className="flex justify-center items-center mr-[40px] border-2 p-[23px] shadow-[4px_4px_1px_black] rounded-md w-[260px]">
                <img
                    src={image}
                    alt={title}
                    className="w-[60px] h-[60px] object-contain mr-[20px]"
                />
                <p className="text-[48px] font-bold">{date}</p>
            </div>
            <div className="flex flex-col justify-between w-[711px]">
                <h4 className="text-[24px] font-bold mb-[16px]">{title}</h4>
                <p className="text-[16px] font-medium">{text}</p>
            </div>
        </div>
    );
};
