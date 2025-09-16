import { useState } from "react";
import { FiMinus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { type AccondionItemType } from "../../../types/accondionItemType";

export const AccordionItem = ({ title, text }: AccondionItemType) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className={`border-1 w-[620px] rounded-md mb-4 transition-all duration-300 ${
                isOpen ? "bg-white" : "bg-[#ffefe5] hover:bg-[#fbe4d5]"
            }`}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center cursor-pointer w-full px-[30px] py-[26px]"
            >
                <h3 className="font-semibold text-[18px] text-left pr-4 flex-1">
                    {title}
                </h3>

                <div className="border rounded-md p-2 bg-[#fff5f0]">
                    {isOpen ? <FiMinus size={16} /> : <GoPlus size={16} />}
                </div>
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen
                        ? "max-h-[500px] opacity-100 border-t-2 mx-5 py-5"
                        : "max-h-0 opacity-0"
                }`}
            >
                <div className="px-4">
                    <p className="text-[16px] font-medium">{text}</p>
                </div>
            </div>
        </div>
    );
};