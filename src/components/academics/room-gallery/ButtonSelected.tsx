import type { ButtonSelectedType } from "../../../types/buttonSelectedType";

export const ButtonSelected = ({
    name,
    isActive = false,
    onClick,
}: ButtonSelectedType) => {
    return (
        <button
            className={`border rounded-md px-[26px] py-[10px] cursor-pointer transition-colors duration-200 ${
                isActive
                    ? "bg-[#FFEFE5] border-orange-400"
                    : "bg-white hover:bg-[#FFEFE5]"
            }`}
            onClick={onClick}
        >
            {name}
        </button>
    );
};
