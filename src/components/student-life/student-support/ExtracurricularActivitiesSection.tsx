import { StudentSupportData } from "./ExtracurricularActivitiesData";
import { StudentSupportItem } from "./ExtracurricularActivitiesItem";

export const StudentSupportSection = () => {
    return (
        <div className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white">
                    Our Achievements
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Student Support
                </h2>
                <span className="block text-[16px] font-medium w-[880px] text-center">
                    At Little Learners Academy, we are committed to providing a
                    supportive and nurturing environment that meets the unique
                    needs of each student. Our student support services include
                </span>
            </div>
            <div className="flex justify-center items-center gap-12">
                {StudentSupportData.map((item) => (
                    <div key={item.id}>
                        <StudentSupportItem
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
