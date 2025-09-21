export const WelcomeSection = () => {
    return (
        <div
            id="welcome-section"
            className="flex justify-center items-center mb-[150px]"
        >
            <div className="mr-[60px]">
                <img
                    src="/image/img/image1.png"
                    alt="Photo"
                    className="w-[615px] h-[663px] object-contain"
                />
            </div>
            <div className="w-[665px]">
                <p className="inline text-[18px] font-medium border-b-2 pb-1">
                    Welcome to Little Learners Academy
                </p>
                <div className="mt-1 text-[40px]/[130%] font-extrabold tracking-tight">
                    <h1>Where Young Minds Blossom and</h1>
                    <h1 className="text-[#ff8d4c]">Dreams Take Flight. </h1>
                </div>
                <p className="mt-[20px] text-[16px] font-medium">
                    Our kinder garden school provides a nurturing and
                    stimulating environment, fostering a love for learning that
                    lasts a lifetime. Join us as we embark on an exciting
                    educational journey together!
                </p>
                <div className="flex justify-between items-center mt-[50px] px-[40px] py-[20px] border-2 rounded-2xl bg-[#ffefe5] shadow-[10px_10px_2px_#ffbe99]">
                    <div>
                        <p className="text-[34px] font-extrabold">+7000</p>
                        <span className="text-[16px] font-medium">
                            Students Passed Out
                        </span>
                    </div>
                    <div>
                        <p className="text-[34px] font-extrabold">+37</p>
                        <span className="text-[16px] font-medium">
                            Awards & Recognitions
                        </span>
                    </div>
                    <div>
                        <p className="text-[34px] font-extrabold">+15</p>
                        <span className="text-[16px] font-medium">
                            Experience Educators
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
