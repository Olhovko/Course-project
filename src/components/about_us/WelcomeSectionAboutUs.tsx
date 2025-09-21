export const WelcomeSectionAboutUs = () => {
    return (
        <div
            id="welcome-section-about-us"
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
                        Overview
                    </span>
                    <h2 className="mt-[10px] text-[38px] font-bold leading-[130%]">
                        Welcome to Little Learners Academy
                    </h2>
                </div>
                <p className="w-[535px] text-[16px] font-medium">
                    A leading kinder garden school dedicated to providing a
                    nurturing and stimulating environment for young learners.
                    With a commitment to excellence in early education, we
                    believe in shaping curious minds and building a strong
                    foundation for a lifelong love of learning. Our holistic
                    approach fosters intellectual, social, emotional, and
                    physical development, ensuring that each child reaches their
                    full potential.
                </p>
            </div>
        </div>
    );
};
