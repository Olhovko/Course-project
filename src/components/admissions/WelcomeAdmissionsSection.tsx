export const WelcomeAdmissionsSection = () => {
    return (
        <div
            id="welcome-section-admissions"
            className="flex justify-center items-center mt-[40px]"
        >
            <div className="flex justify-between items-center relative w-[1280px] bg-white border-2 rounded-md shadow-[4px_4px_1px_black] px-[80px] py-[102px] mb-[150px]">
                <div>
                    <img
                        src="/image/icons/icon13.png"
                        alt="small squares icon"
                        className="absolute top-0 left-0"
                    />
                    <span className="border-2 rounded-md px-[16px] py-[8px] ">
                        Admission
                    </span>
                    <h2 className="mt-[10px] text-[38px] font-bold leading-[130%]">
                        Join Our Family of Young Learners
                    </h2>
                </div>
                <p className="w-[535px] text-[16px] font-medium">
                    At Little Learners Academy, we welcome you to embark on an
                    exciting educational journey for your child. Our admission
                    process is designed to be transparent, straightforward, and
                    inclusive. Here's a step-by-step guide to joining our school
                </p>
            </div>
        </div>
    );
};
