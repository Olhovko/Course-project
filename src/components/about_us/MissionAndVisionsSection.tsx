export const MissionAndVisionsSection = () => {
    return (
        <div
            id="mission-visions-section"
            className="flex flex-col justify-center items-center mb-[154px]"
        >
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white text-center">
                    Mission & Visions
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Our Mission & Visions
                </h2>
                <span className="block w-[880px] text-center text-[16px] font-medium">
                    We are here to provide a nurturing and inclusive environment
                    where young minds can thrive, fostering a love for learning
                    and personal growth.
                </span>
            </div>
            <ul className="flex justify-between items-center gap-[40px]  ">
                <li className="flex flex-col justify-between gap-[50px] w-[620px] h-[330px] border-2 rounded-md shadow-[4px_4px_1px_black] p-[50px] bg-white hover:scale-105 transition-transform">
                    <div className="flex justify-between items-center">
                        <h3 className="text-[38px] font-bold">Mission</h3>
                        <img
                            src="./src/assets/image/icons/icon14.png"
                            alt="picture of mountains"
                            className="w-[60px] h-[60px] object-contain"
                        />
                    </div>
                    <p className="row-start-2 col-start-1 col-end-3">
                        At Little Learners Academy, our mission is to inspire a
                        passion for learning and empower young minds to become
                        confident, compassionate, and creative individuals. We
                        strive to create a safe and inclusive space where
                        children thrive academically, socially, and emotionally,
                        setting the stage for a successful educational journey.
                    </p>
                </li>
                <li className="flex flex-col justify-between gap-[50px] w-[620px] h-[330px] border-2 rounded-md shadow-[4px_4px_1px_black] p-[50px] bg-white hover:scale-105 transition-transform">
                    <div className="flex justify-between items-center">
                        <h3 className="text-[38px] font-bold">Vision</h3>
                        <img
                            src="./src/assets/image/icons/icon15.png"
                            alt="picture of mountains"
                            className="w-[60px] h-[60px] object-contain"
                        />
                    </div>
                    <p className="row-start-2 col-start-1 col-end-3">
                        Our vision is to be a beacon of educational excellence,
                        where children are encouraged to explore, discover, and
                        express their unique talents. We aim to foster a
                        generation of lifelong learners equipped with critical
                        thinking, empathy, and a deep appreciation for
                        diversity.
                    </p>
                </li>
            </ul>
        </div>
    );
};
