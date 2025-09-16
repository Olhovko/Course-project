import type { StudentsLearnItemType } from "../../../types/studentsLearnItemType";

export const EventsAndCelebrationsItem = ({
    image,
    title,
    text,
}: StudentsLearnItemType) => {
    return (
        <div className="flex flex-col justify-between items-center w-[400px] h-[466px] bg-white p-[40px] border-2 rounded-md shadow-[4px_4px_1px_black] relative hover:scale-105 transition-transform">
            <div className="bg-[#FFEFE5] w-[393px] h-[93px] absolute top-30 z-10 border-y-2"></div>
            <img
                src={image}
                alt={title}
                className="w-[320px] h-[227px] mb-[40px] object-contain z-20"
            />
            <h4 className="font-bold text-[24px] mb-[14px]">{title}</h4>
            <span className="text-[16px] font-medium text-center text-[#4C4C4D]">
                {text}
            </span>
        </div>
    );
};
