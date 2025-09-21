export const WelcomeStudentLifeSection = () => {
    return (
        <div
            id="welcome-section-student-life"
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
                        Enriching Student Life
                    </span>
                    <h2 className="mt-[10px] text-[38px] font-bold leading-[130%]">
                        Embracing Learning with Discovery and Joy
                    </h2>
                </div>
                <p className="w-[535px] text-[16px] font-medium">
                    Welcome to our Student Life page, where the magic of
                    childhood comes alive through the enriching experiences and
                    adventures that our students embark on each day. At our
                    kindergarten school, we believe that learning goes beyond
                    textbooks, and we strive to create a holistic and engaging
                    environment that nurtures every aspect of a child's
                    development.
                </p>
            </div>
        </div>
    );
};
