import { EducationForm } from "./EducationForm";

export const StudentInformationSection = () => {
    return (
        <div id="student-information-section" className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[100px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white">
                    Contact Form
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Student Information
                </h2>
                <span className="block text-[16px] font-medium w-[880px] text-center">
                    If you have specific questions or wish to request more
                    information about Little Learners Academy, please complete
                    the contact form below. Kindly provide the following details
                    to help us better understand your needs
                </span>
            </div>
            <EducationForm />
        </div>
    );
};
