import { AccordionItem } from "./AccordionItem";
import { AccordionData } from "./AccordionData";

export const QuestionsSection = () => {
    const leftColumnData = AccordionData.filter((_, index) => index % 2 === 0);
    const rightColumnData = AccordionData.filter((_, index) => index % 2 === 1);

    return (
        <div id="questions-section" className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="mb-[14px] text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md bg-white">
                    Solutions For The Doubts
                </p>
                <h2 className="mb-[14px] text-[48px] font-bold">
                    Frequently Asked Questions
                </h2>
                <span className="font-medium text-[16px] text-center w-[880px]">
                    Find all the essential information you need in our FAQ
                    section, designed to address the most frequently asked
                    questions and help you make informed decisions for your
                    child's education.
                </span>
            </div>
            <div className="flex gap-[24px]">
                <div className="flex flex-col">
                    {leftColumnData.map((item) => (
                        <AccordionItem
                            key={item.id}
                            id={item.id}
                            title={item.title}
                            text={item.text}
                        />
                    ))}
                </div>
                <div className="flex flex-col">
                    {rightColumnData.map((item) => (
                        <AccordionItem
                            key={item.id}
                            id={item.id}
                            title={item.title}
                            text={item.text}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
