import { Link } from "react-router-dom";

export const NavigateSection = () => {
    return (
        <div className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white">
                    Explore More
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Navigate through our Pages
                </h2>
                <span className="block w-[880px] text-center text-[16px] font-medium">
                    Your gateway to discovering a wealth of valuable information
                    about our kindergarten school, Feel free to explore and
                    learn more about the enriching experiences that await your
                    child at our kindergarten school
                </span>
            </div>
            <div className="grid grid-cols-2 gap-[40px]">
                <div className="flex flex-col justify-center items-center w-[620px] p-[60px] border-2 rounded-md shadow-[4px_4px_1px_black] bg-white hover:scale-105 transition-transform">
                    <h4 className="font-bold text-[34px] mb-[24px]">
                        About Us
                    </h4>
                    <img
                        src="./src/assets/image/icons/icon11.png"
                        alt="Icons stripes"
                        className="w-[500px] h-[20px] mb-[40px]"
                    />
                    <span className="block text-[16px] font-medium text-[#4C4C4D] mb-[60px] text-center">
                        Discover our Mission, Values, and our unwavering
                        commitment to providing the best learning experience for
                        your child. Learn about our passionate educators and our
                        engaging approach to early education.
                    </span>

                    <Link
                        to="/aboutUs#welcome-section-about-us"
                        className="flex justify-center items-center border-2 rounded-md shadow-[4px_4px_1px_black] w-[500px] py-[18px] bg-[#FFDECC] hover:scale-105 transition-transform text-[16px] font-medium"
                    >
                        Learn More
                        <img
                            src="./src/assets/image/icons/icon12.png"
                            alt="Arrow"
                            className="ml-[10px]"
                        />
                    </Link>
                </div>
                <div className="flex flex-col justify-center items-center w-[620px] p-[60px] border-2 rounded-md shadow-[4px_4px_1px_black] bg-white hover:scale-105 transition-transform">
                    <h4 className="font-bold text-[34px] mb-[24px]">
                        Academics
                    </h4>
                    <img
                        src="./src/assets/image/icons/icon11.png"
                        alt="Icons stripes"
                        className="w-[500px] h-[20px] mb-[40px]"
                    />
                    <span className="block text-[16px] font-medium text-[#4C4C4D] mb-[60px] text-center">
                        Delve into our comprehensive academic programs designed
                        to stimulate young minds, foster creativity, and
                        encourage a love for learning. Explore our well-rounded
                        curriculum that nurtures both intellectual and social
                        development.
                    </span>

                    <Link
                        to="/academics#welcome-section-academics"
                        className="flex justify-center items-center border-2 rounded-md shadow-[4px_4px_1px_black] w-[500px] py-[18px] bg-[#FFDECC] hover:scale-105 transition-transform text-[16px] font-medium"
                    >
                        Learn More
                        <img
                            src="./src/assets/image/icons/icon12.png"
                            alt="Arrow"
                            className="ml-[10px]"
                        />
                    </Link>
                </div>
                <div className="flex flex-col justify-center items-center w-[620px] p-[60px] border-2 rounded-md shadow-[4px_4px_1px_black] bg-white hover:scale-105 transition-transform">
                    <h4 className="font-bold text-[34px] mb-[24px]">
                        Student Life
                    </h4>
                    <img
                        src="./src/assets/image/icons/icon11.png"
                        alt="Icons stripes"
                        className="w-[500px] h-[20px] mb-[40px]"
                    />
                    <span className="block text-[16px] font-medium text-[#4C4C4D] mb-[60px] text-center">
                        Peek into the vibrant and enriching world of Student
                        Life at Little Learners Academy. Discover the array of
                        extracurricular activities, arts and crafts, sports, and
                        social events that make our school experience truly
                        memorable.
                    </span>

                    <Link
                        to="/studentLife#welcome-section-student-life"
                        className="flex justify-center items-center border-2 rounded-md shadow-[4px_4px_1px_black] w-[500px] py-[18px] bg-[#FFDECC] hover:scale-105 transition-transform text-[16px] font-medium"
                    >
                        Learn More
                        <img
                            src="./src/assets/image/icons/icon12.png"
                            alt="Arrow"
                            className="ml-[10px]"
                        />
                    </Link>
                </div>
                <div className="flex flex-col justify-center items-center w-[620px] p-[60px] border-2 rounded-md shadow-[4px_4px_1px_black] bg-white hover:scale-105 transition-transform">
                    <h4 className="font-bold text-[34px] mb-[24px]">
                        Admissions
                    </h4>
                    <img
                        src="./src/assets/image/icons/icon11.png"
                        alt="Icons stripes"
                        className="w-[500px] h-[20px] mb-[40px]"
                    />
                    <span className="block text-[16px] font-medium text-[#4C4C4D] mb-[60px] text-center">
                        Learn about our Enrollment Process and how to secure
                        your child's place at Little Learners Academy. Find
                        information about our admission requirements,
                        application deadlines, and available spaces.
                    </span>

                    <Link
                        to="/admissions#welcome-section-admissions"
                        className="flex justify-center items-center border-2 rounded-md shadow-[4px_4px_1px_black] w-[500px] py-[18px] bg-[#FFDECC] hover:scale-105 transition-transform text-[16px] font-medium"
                    >
                        Learn More
                        <img
                            src="./src/assets/image/icons/icon12.png"
                            alt="Arrow"
                            className="ml-[10px]"
                        />
                    </Link>
                </div>
            </div>
        </div>
    );
};
