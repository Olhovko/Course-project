import { ExtracurricularActivitiesData } from "./ExtracurricularActivitiesData";
import { ExtracurricularActivitiesItem } from "./ExtracurricularActivitiesItem";

export const ExtracurricularActivitiesSection = () => {
    return (
        <div className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white">
                    Our Features
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Extracurricular Activities
                </h2>
                <span className="block text-[16px] font-medium w-[880px] text-center">
                    At Little Learners Academy, we believe in nurturing
                    well-rounded individuals. Our extracurricular activities
                    offer a diverse range of experiences that complement our
                    academic curriculum and encourage students to explore their
                    interests and passions. We offer a wide array of
                    extracurricular activities, including
                </span>
            </div>
            <div className="grid grid-cols-3 gap-12">
                {ExtracurricularActivitiesData.map((item) => (
                    <div key={item.id}>
                        <ExtracurricularActivitiesItem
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
