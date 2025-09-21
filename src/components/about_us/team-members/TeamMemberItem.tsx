import { FaEnvelope } from "react-icons/fa";
import type { TeamMemberType } from "../../../types/teamMemberType";

export const TeamMemberItem = ({
    image,
    text,
    title,
    name,
}: TeamMemberType) => {
    return (
        <div className="w-[620px] h-[404px] bg-white shadow-[4px_4px_1px_black] border-2 rounded-md p-[40px] hover:scale-105 transition-transform">
            <div className="flex justify-between items-center pb-[24px]">
                <div className="flex items-center gap-2">
                    <img
                        src={image}
                        alt={name}
                        className="w-[80px] h-[80px] object-contain"
                    />
                    <h4 className="text-[24px] font-extrabold">{name}</h4>
                </div>
                <div className="border-2 rounded-md p-[14px] bg-[#FFDECC]">
                    <FaEnvelope className="w-[20px] h-[20px]" />
                </div>
            </div>
            <div className="border-2 rounded-md bg-[#FFF5F0] p-[24px]">
                <p className="text-[20px] font-semibold mb-[16px]">{title}</p>
                <span className="text-[16px] font-medium">{text}</span>
            </div>
        </div>
    );
};
