export const SpecialFeatures = () => {
    return (
        <div id="special-features" className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white">
                    Our Features
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Our Special Features
                </h2>
                <span className="block text-[16px] font-medium w-[880px] text-center">
                    Our kinder garden school provides a nurturing and
                    stimulating environment, fostering a love for learning that
                    lasts a lifetime. Join us as we embark on an exciting
                    educational journey together!
                </span>
            </div>
            <div>
                <ul className="grid grid-cols-3 gap-20 ">
                    <li className="relative block w-[400px] h-[267px] border-2 rounded-xl shadow-[5px_5px_1px_black] px-[40px] py-[60px_40px] hover:scale-105 transition-transform bg-white">
                        <div className="absolute -top-8 left-6 border-2 bg-[#ffdecc] rounded-md p-[16px]">
                            <img
                                src="../src/assets/image/icons/icon21.png"
                                alt="Icon"
                                className="w-[24px] "
                            />
                        </div>
                        <div>
                            <h4 className="text-[24px] font-bold mb-[16px] ">
                                Thematic Learning
                            </h4>
                            <p className="text-[16px] font-medium">
                                Our curriculum is centered around engaging
                                themes that capture children's imaginations.
                                Each theme integrates multiple subjects, making
                                learning enjoyable and relevant.
                            </p>
                        </div>
                    </li>
                    <li className="relative block w-[400px] h-[267px] border-2 rounded-xl shadow-[5px_5px_1px_black] px-[40px] py-[60px_40px] hover:scale-105 transition-transform bg-white">
                        <div className="absolute -top-8 left-6 border-2 bg-[#ffdecc] rounded-md p-[16px]">
                            <img
                                src="../src/assets/image/icons/icon22.png"
                                alt="Icon"
                                className="w-[24px] "
                            />
                        </div>
                        <div>
                            <h4 className="text-[24px] font-bold mb-[16px] ">
                                STEAM Education
                            </h4>
                            <p className="text-[16px] font-medium">
                                We offer innovative STEAM (Science, Technology,
                                Engineering, Arts, and Mathematics) programs
                                that promote hands-on exploration, critical
                                thinking, and problem-solving skills.
                            </p>
                        </div>
                    </li>
                    <li className="relative block w-[400px] h-[267px] border-2 rounded-xl shadow-[5px_5px_1px_black] px-[40px] py-[60px_40px] hover:scale-105 transition-transform bg-white">
                        <div className="absolute -top-8 left-6 border-2 bg-[#ffdecc] rounded-md p-[16px]">
                            <img
                                src="../src/assets/image/icons/icon23.png"
                                alt="Icon"
                                className="w-[24px] "
                            />
                        </div>
                        <div>
                            <h4 className="text-[24px] font-bold mb-[16px] ">
                                Language Immersion
                            </h4>
                            <p className="text-[16px] font-medium">
                                Through language immersion programs, children
                                have the opportunity to learn a second language,
                                enhancing cognitive development and global
                                awareness.
                            </p>
                        </div>
                    </li>
                    <li className="relative block w-[400px] h-[267px] border-2 rounded-xl shadow-[5px_5px_1px_black] px-[40px] py-[60px_40px] hover:scale-105 transition-transform bg-white">
                        <div className="absolute -top-8 left-6 border-2 bg-[#ffdecc] rounded-md p-[16px]">
                            <img
                                src="../src/assets/image/icons/icon24.png"
                                alt="Icon"
                                className="w-[24px] "
                            />
                        </div>
                        <div>
                            <h4 className="text-[24px] font-bold mb-[16px] ">
                                Art and Creativity
                            </h4>
                            <p className="text-[16px] font-medium">
                                Art is celebrated at Little Learners Academy.
                                Our art-focused activities encourage
                                self-expression, creativity, and the
                                appreciation of various art forms.
                            </p>
                        </div>
                    </li>
                    <li className="relative block w-[400px] h-[267px] border-2 rounded-xl shadow-[5px_5px_1px_black] px-[40px] py-[60px_40px] hover:scale-105 transition-transform bg-white">
                        <div className="absolute -top-8 left-6 border-2 bg-[#ffdecc] rounded-md p-[16px]">
                            <img
                                src="../src/assets/image/icons/icon25.png"
                                alt="Icon"
                                className="w-[24px] "
                            />
                        </div>
                        <div>
                            <h4 className="text-[24px] font-bold mb-[16px] ">
                                Outdoor Education
                            </h4>
                            <p className="text-[16px] font-medium">
                                Our expansive outdoor learning spaces provide a
                                stimulating environment for children to explore
                                nature, fostering a connection with the
                                environment.
                            </p>
                        </div>
                    </li>
                    <li className="relative block w-[400px] h-[267px] border-2 rounded-xl shadow-[5px_5px_1px_black] px-[40px] py-[60px_40px] hover:scale-105 transition-transform bg-white">
                        <div className="absolute -top-8 left-6 border-2 bg-[#ffdecc] rounded-md p-[16px]">
                            <img
                                src="../src/assets/image/icons/icon26.png"
                                alt="Icon"
                                className="w-[24px] "
                            />
                        </div>
                        <div>
                            <h4 className="text-[24px] font-bold mb-[16px] ">
                                Play-Based Learning
                            </h4>
                            <p className="text-[16px] font-medium">
                                Play is an integral part of early childhood
                                education. Our play-based approach enhances
                                social skills, emotional development, and
                                imaginative thinking.
                            </p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    );
};
