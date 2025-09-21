import { StudentsLearnData } from "./StudentsLearnData";
import { StudentsLearnItem } from "./StudentsLearnItem";

export const StudentsLearnSection = () => {
    return (
        <div className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white">
                    Our Features
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    What Students Learn
                </h2>
                <span className="block text-[16px] font-medium w-[880px] text-center">
                    OAt Little Learners Academy, we strive to cultivate a love
                    for learning and equip children with essential skills for
                    their future success. Our academic programs cover a wide
                    range of subjects, allowing students to develop a strong
                    foundation and discover their interests. Some key areas of
                    learning include.
                </span>
            </div>
            <div className="grid grid-cols-3 gap-8">
                {StudentsLearnData.map((item) => (
                    <div key={item.id}>
                        <StudentsLearnItem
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
