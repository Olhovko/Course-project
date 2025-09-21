import { FaArrowRight } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

export const Header = () => {
    const location = useLocation();

    return (
        <>
            <div className="flex justify-center items-center relative mx-6 my-3 border-2 border-gray-800 rounded-md bg-[rgb(255,222,204)] h-[48px] overflow-hidden ">
                <img
                    src="../src/assets/image/icons/icon3.png"
                    alt="Image"
                    className="absolute left-0 bottom-0 top-0 rounded-l-md"
                />
                <img
                    src="../src/assets/image/icons/icon1.png"
                    alt="Image"
                    className="absolute left-100 top-0"
                />
                <p className="mr-[14px] text-[16px] text-gray-900 z-10">
                    Admission is Open, Grab your seat now
                </p>
                <Link
                    to="/contact"
                    className="hover:scale-120 transition-transform"
                >
                    <FaArrowRight />
                </Link>
                <img
                    src="../src/assets/image/icons/icon2.png"
                    alt="Image"
                    className="absolute right-120 bottom-0"
                />
                <img
                    src="../src/assets/image/icons/icon4.png"
                    alt="Image"
                    className="absolute right-0 bottom-0 top-0 rounded-r-md"
                />
            </div>
            <div></div>
            <nav
                className="grid grid-cols-[1fr_2fr_3fr] h-[66px] mt-[14px] mx-6 bg-white justify-center items-center text-[16px] font-medium text-gray-900 border-2 rounded-md sticky top-0 z-50
"
            >
                <div className="h-full flex justify-center border-r-2 bg-[rgb(255,141,76)]">
                    <Link
                        to="/"
                        className="cursor-pointer flex items-center justify-center object-contain"
                    >
                        <img
                            src="../src/assets/image/icons/logo.png"
                            alt="School Logo"
                            className="h-[34px]"
                        />
                    </Link>
                </div>
                <div></div>
                <ul className="flex items-center justify-end h-full">
                    <li className="h-full border-l-2">
                        <Link
                            to="/"
                            className={`block h-full content-center px-6 text-nowrap cursor-pointer ${
                                location.pathname === "/" ||
                                location.pathname === ""
                                    ? "bg-[#ff8d4c] text-white hover:bg-[#FFEFE5]"
                                    : "hover:bg-[rgb(255,239,229)]"
                            }`}
                        >
                            Home
                        </Link>
                    </li>
                    <li className="h-full border-l-2">
                        <Link
                            to="/aboutUs"
                            className={`block h-full content-center px-6 text-nowrap cursor-pointer ${
                                location.pathname === "/aboutUs"
                                    ? "bg-[#ff8d4c] text-white hover:bg-[#FFEFE5]"
                                    : "hover:bg-[rgb(255,239,229)]"
                            }`}
                        >
                            About Us
                        </Link>
                    </li>
                    <li className="h-full border-l-2">
                        <Link
                            to="/academics"
                            className={`block h-full content-center px-6 text-nowrap cursor-pointer ${
                                location.pathname === "/academics"
                                    ? "bg-[#ff8d4c] text-white hover:bg-[#FFEFE5]"
                                    : "hover:bg-[rgb(255,239,229)]"
                            }`}
                        >
                            Academics
                        </Link>
                    </li>
                    <li className="h-full border-l-2">
                        <Link
                            to="/admissions"
                            className={`block h-full content-center px-6 text-nowrap cursor-pointer ${
                                location.pathname === "/admissions"
                                    ? "bg-[#ff8d4c] text-white hover:bg-[#FFEFE5]"
                                    : "hover:bg-[rgb(255,239,229)]"
                            }`}
                        >
                            Admissions
                        </Link>
                    </li>
                    <li className="h-full border-l-2">
                        <Link
                            to="/studentLife"
                            className={`block h-full content-center px-6 text-nowrap cursor-pointer ${
                                location.pathname === "/studentLife"
                                    ? "bg-[#ff8d4c] text-white hover:bg-[#FFEFE5]"
                                    : "hover:bg-[rgb(255,239,229)]"
                            }`}
                        >
                            Student Life
                        </Link>
                    </li>
                    <li className="h-full border-l-2">
                        <Link
                            to="/contact"
                            className={`block h-full content-center px-6 text-nowrap cursor-pointer ${
                                location.pathname === "/contact"
                                    ? "bg-[#ff8d4c] text-white hover:bg-[#FFEFE5]"
                                    : "hover:bg-[rgb(255,239,229)]"
                            }`}
                        >
                            Contact
                        </Link>
                    </li>
                </ul>
            </nav>
        </>
    );
};
