import type { StudentsLearnItemType } from "../../../types/studentsLearnItemType";

export const StudentSupportItem = ({
    image,
    title,
    text,
}: StudentsLearnItemType) => {
    return (
        <div className="flex flex-col justify-between items-center w-[406px] h-[217px] bg-white px-[40px] py-[60px_40px] border-2 rounded-md shadow-[4px_4px_1px_black] relative hover:scale-105 transition-transform ">
            <div className="border-2 p-[16px] bg-[#FFDECC] rounded-lg absolute -top-8 left-5">
                <img
                    src={image}
                    alt={title}
                    className="w-[24px] h-[24px] object-contain "
                />
            </div>

            <h4 className="font-bold text-[22px] mb-[16px] self-start">
                {title}
            </h4>
            <span className="text-[16px] font-medium text-[#4C4C4D]">
                {text}
            </span>
        </div>
    );
};
