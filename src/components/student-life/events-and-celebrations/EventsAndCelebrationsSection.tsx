import { EventsAndCelebrationsData } from "./EventsAndCelebrationsData";
import { EventsAndCelebrationsItem } from "./EventsAndCelebrationsItem";

export const EventsAndCelebrationsSection = () => {
    return (
        <div className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white">
                    Our Features
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Events & Celebrations
                </h2>
                <span className="block text-[16px] font-medium w-[880px] text-center">
                    At Little Learners Academy, we celebrate every milestone and
                    create cherished memories for our students. Throughout the
                    year, we host a variety of events and celebrations that
                    bring the entire school community together. Some of our
                    memorable events include
                </span>
            </div>
            <div className="grid grid-cols-3 gap-8">
                {EventsAndCelebrationsData.map((item) => (
                    <div key={item.id}>
                        <EventsAndCelebrationsItem
                            id={item.id}
                            image={item.image}
                            title={item.title}
                            text={item.text}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
