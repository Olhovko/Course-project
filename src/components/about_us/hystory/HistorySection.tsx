import { HystoryItemData } from "./HystoryItemData";
import { StepsOfHistoryComponent } from "./StepsOfHistoryComponent";

export const HistorySection = () => {
    return (
        <div
            id="history-section"
            className="flex flex-col justify-center items-center mb-[154px]"
        >
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white text-center">
                    Our Progressive Journey
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">Our History</h2>
                <span className="block w-[880px] text-center text-[16px] font-medium">
                    Founded with a passion for early education in 2005, our
                    kindergarten school boasts a rich history of empowering
                    young learners to reach their potential through innovative
                    teaching methods and a supportive learning environment
                </span>
            </div>
            <div className="p-[100px] bg-white border-2 rounded-md shadow-[4px_4px_1px_black] relative">
                <img
                    src="./src/assets/image/svg/subcontainer.svg"
                    alt="Inline component"
                    className="absolute top-38 left-15 z-20"
                />
                {HystoryItemData.map((component) => (
                    <div key={component.id}>
                        <StepsOfHistoryComponent
                            id={component.id}
                            image={component.image}
                            date={component.date}
                            title={component.title}
                            text={component.text}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
