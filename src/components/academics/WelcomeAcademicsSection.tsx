export const WelcomeAcademicsSection = () => {
    return (
        <div
            id="welcome-section-academics"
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
                        Academics
                    </span>
                    <h2 className="mt-[10px] text-[38px] font-bold leading-[130%]">
                        Nurturing Young Minds for Success
                    </h2>
                </div>
                <p className="w-[535px] text-[16px] font-medium">
                    Welcome to our Academics page, where we take pride in
                    providing a comprehensive and stimulating educational
                    experience for your child. Our kindergarten school's
                    academic program is thoughtfully designed to foster a love
                    for learning while building a strong foundation of essential
                    skills and knowledge. From language arts and mathematics to
                    science and social studies, our curriculum is carefully
                    crafted to spark curiosity and encourage active exploration.
                </p>
            </div>
        </div>
    );
};
