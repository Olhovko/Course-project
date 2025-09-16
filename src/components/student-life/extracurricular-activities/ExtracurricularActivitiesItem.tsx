import type { StudentsLearnItemType } from "../../../types/studentsLearnItemType";

export const ExtracurricularActivitiesItem = ({
    image,
    title,
    text,
}: StudentsLearnItemType) => {
    return (
        <div className="flex flex-col justify-between items-center w-[400px] h-[243px] bg-white px-[40px] py-[60px_40px] border-2 rounded-md shadow-[4px_4px_1px_black] relative hover:scale-105 transition-transform ">
            <div className="border-2 p-[16px] bg-[#FFDECC] rounded-lg absolute -top-8 left-5">
                <img
                    src={image}
                    alt={title}
                    className="w-[16px] h-[16px] object-contain "
                />
            </div>

            <h4 className="font-bold text-[24px] mb-[16px] self-start">
                {title}
            </h4>
            <span className="text-[16px] font-medium text-[#4C4C4D]">
                {text}
            </span>
        </div>
    );
};
